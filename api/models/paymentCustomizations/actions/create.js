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

    const { title, status, paymentMethods, conditions, conditionType, functionType } = params.paymentCustomizations;
    let paymentId;

    try {

      const createResponse = await shopify.graphql(
        `mutation PaymentCustomizationCreate($input: PaymentCustomizationInput!) {
            paymentCustomizationCreate(paymentCustomization: $input) {
              paymentCustomization {
                id
              }
              userErrors {
                message
                field
              }
            }
          }`,
        {
          input: {
            functionId: config.SHOPIFY_PAYMENT_CUSTOMIZATION_ID,
            title: title,
            enabled: status,
          },
        }
      );

      logger.info("Payment customization creation response", { response: createResponse });

      // Check for userErrors in the response
      if (createResponse.paymentCustomizationCreate.userErrors &&
        createResponse.paymentCustomizationCreate.userErrors.length > 0) {
        const errors = createResponse.paymentCustomizationCreate.userErrors;
        logger.error("Failed to create payment customization in Shopify", { errors });
        throw new Error(`Failed to create payment customization: ${errors.map(e => e.message).join(', ')}`);
      }

      if (!createResponse.paymentCustomizationCreate.paymentCustomization) {
        logger.error("No payment customization returned from Shopify");
        throw new Error("Failed to create payment customization: No data returned");
      }

      // Store the Shopify payment customization ID
      paymentId = createResponse.paymentCustomizationCreate.paymentCustomization.id.replace("gid://shopify/PaymentCustomization/", "");
      record.paymentId = paymentId;

    } catch (error) {
      logger.error("Error creating payment customization in Shopify", {
        error: error.message,
        stack: error.stack
      });
      throw new Error(error.message);
    }

    // Only proceed to create metafields if we have a valid payment ID
    if (paymentId) {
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
        paymentMethods: paymentMethods,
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
                namespace: "$app:uncap-checkout-payment-customization"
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
            customizationId: `gid://shopify/PaymentCustomization/${paymentId}`,
            configurationValue: JSON.stringify(metaFieldPayload)
          }
        );

        logger.info("Metafield creation response", { response: createMeta });

        // Check for userErrors in the metafield response
        if (createMeta.metafieldsSet.userErrors &&
          createMeta.metafieldsSet.userErrors.length > 0) {
          const errors = createMeta.metafieldsSet.userErrors;
          logger.error("Failed to set metafields for payment customization", { errors });
          throw new Error(`Failed to set metafields: ${errors.map(e => e.message).join(', ')}`);
        }

      } catch (error) {
        logger.error("Error setting metafields for payment customization", {
          error: error.message,
          stack: error.stack,
          paymentId
        });
        throw new Error(`Error setting metafields: ${error.message}`);
      }
    } else {
      logger.error("Cannot set metafields, missing payment ID");
      throw new Error("Cannot set metafields: Missing payment ID");
    }

    // Save the record to Gadget's database
    await save(record);

  } catch (error) {
    logger.error("Failed to create payment customization", {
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
