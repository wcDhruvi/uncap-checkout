import { deleteRecord, ActionOptions } from "gadget-server";

/** @type { ActionRun } */
export const run = async ({ params, record, logger, api, connections }) => {
  try {

    const shopify = connections.shopify.current;
    if (!shopify) {
      throw new Error("Shopify connection is not available");
    }

    try {
      const getPayment = await api.paymentCustomizations.findById(record.id, {

        select: { paymentId: true }
      });

      const paymentId = `gid://shopify/PaymentCustomization/${getPayment.paymentId}`;

      const createResponse = await shopify.graphql(

        `mutation PaymentCustomizationDelete($id: ID!) {
          paymentCustomizationDelete(id: $id) {
            deletedId
            userErrors {
              message
              code
            }
          }
        }`,
        {
          id: paymentId
        }
      );
      if (createResponse.paymentCustomizationDelete.userErrors &&
        createResponse.paymentCustomizationDelete.userErrors.length > 0) {
        const errors = createResponse.paymentCustomizationDelete.userErrors;
        throw new Error(`Failed to create payment customization: ${errors.map(e => e.message).join(', ')}`);
      }

      await deleteRecord(record);

    } catch (error) {
      throw new Error(error.message);
    }

  } catch (error) {
    throw error;
  };
};

/** @type { ActionOptions } */
export const options = {
  actionType: "delete",
};
