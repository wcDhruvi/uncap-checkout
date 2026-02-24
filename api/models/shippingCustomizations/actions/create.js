import { applyParams, save, ActionOptions, preventCrossShopDataAccess } from "gadget-server";

/** @type { ActionRun } */
export const run = async ({ params, record, logger, api, connections, config }) => {
  try {
    applyParams(params, record);
    preventCrossShopDataAccess(params, record);
    const shopify = connections.shopify.current;
    //const shopify = await connections.shopify.forShopId(record.shopId);
    if (!shopify) {
      logger.error("Shopify connection is not available");
      throw new Error("Shopify connection is not available");
    }

    const { title, status, shippingMethods, conditions, conditionType, functionType } = params.shippingCustomizations;
    let shippingId;

    try {
      const createResponse = await shopify.graphql(
        `mutation DeliveryCustomizationCreate($input: DeliveryCustomizationInput!) {
          deliveryCustomizationCreate(deliveryCustomization: $input) {
            deliveryCustomization {
              id
            }
            userErrors {
              message
            }
          }
        }`,
        {
          input: {
            functionId: config.SHOPIFY_DELIVERY_CUSTOMIZATION_ID,
            title: title,
            enabled: status,
          },
        }
      );



      // Check for userErrors in the response
      if (createResponse.deliveryCustomizationCreate.userErrors &&
        createResponse.deliveryCustomizationCreate.userErrors.length > 0) {
        const errors = createResponse.deliveryCustomizationCreate.userErrors;
        logger.error("Failed to create shipping customization in Shopify", { errors });
        throw new Error(`Failed to create shipping customization: ${errors.map(e => e.message).join(', ')}`);
      }

      if (!createResponse.deliveryCustomizationCreate.deliveryCustomization) {
        logger.error("No shipping customization returned from Shopify");
        throw new Error("Failed to create shipping customization: No data returned");
      }

      // Store the Shopify payment customization ID
      shippingId = createResponse.deliveryCustomizationCreate.deliveryCustomization.id.replace("gid://shopify/DeliveryCustomization/", "");
      record.shippingId = shippingId;

    } catch (error) {
      logger.error("Error creating shipping customization in Shopify", {
        error: error.message,
        stack: error.stack
      });
      throw new Error(error.message);
    }

    // Only proceed to create metafields if we have a valid payment ID
    if (shippingId) {
      // const tags = [];
      // const collectionId = [];
      let newConditions = conditions.map((x) => {
        if (x.type === "1") {
          let ids = [];
          x.values.map((p) => {
            ids.push(p.id);
          });
          return { ...x, values: ids };
        } else {
          return x;
        }
      });
      const metaFieldPayload = {
        functionType: functionType,
        shippingMethods: shippingMethods,
        conditions: newConditions,
        conditionType: conditionType,
        //  tags: tags,
        //  collectionId: collectionId
      };

      try {
        const createMeta = await shopify.graphql(
          `mutation MetafieldsSet($customizationId: ID!, $configurationValue: String!) {
            metafieldsSet(metafields: [
              {
                ownerId: $customizationId
                namespace: "$app:uncap-checkout-shipping-customization"
                key: "uncap-checkout-function-configuration"
                value: $configurationValue
                type: "json"
              }
            ]) {
              metafields {
                id
              }
              userErrors {
                message
                field
              }
            }
          }`,
          {
            customizationId: `gid://shopify/DeliveryCustomization/${shippingId}`,
            configurationValue: JSON.stringify(metaFieldPayload)
          }
        );

        logger.info("Metafield creation response", { response: createMeta });

        // Check for userErrors in the metafield response
        if (createMeta.metafieldsSet.userErrors &&
          createMeta.metafieldsSet.userErrors.length > 0) {
          const errors = createMeta.metafieldsSet.userErrors;
          logger.error("Failed to set metafields for shipping customization", { errors });
          throw new Error(`Failed to set metafields: ${errors.map(e => e.message).join(', ')}`);
        }

      } catch (error) {
        logger.error("Error setting metafields for shipping customization", {
          error: error.message,
          stack: error.stack,
          paymentId
        });
        throw new Error(`Error setting metafields: ${error.message}`);
      }
    } else {
      logger.error("Cannot set metafields, missing shipping ID");
      throw new Error("Cannot set metafields: Missing shipping ID");
    }

    // Save the record to Gadget's database
    await save(record);

  } catch (error) {
    logger.error("Failed to create shipping customization", {
      error: error.message,
      stack: error.stack,
      params
    });
    throw error; // Re-throw to propagate to the caller
  }
};

/** @type { ActionOptions } */
export const options = {
  actionType: "create",
};
