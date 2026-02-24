import { deleteRecord, ActionOptions } from "gadget-server";

/** @type { ActionRun } */
export const run = async ({ params, record, logger, api, connections }) => {
  try {

    const shopify = connections.shopify.current;
    if (!shopify) {
      throw new Error("Shopify connection is not available");
    }

    try {
      const getPayment = await api.shippingCustomizations.findById(record.id, {
        select: { shippingId: true }
      });

      const shippingId = `gid://shopify/DeliveryCustomization/${getPayment.shippingId}`;

      const createResponse = await shopify.graphql(
        `mutation DeliveryCustomizationDelete($id: ID!) {
  deliveryCustomizationDelete(id: $id) {
    deletedId
    userErrors {
      code
      message
    }
  }
}`,
        {
          id: shippingId
        }
      );
      if (createResponse.deliveryCustomizationDelete.userErrors &&
        createResponse.deliveryCustomizationDelete.userErrors.length > 0) {
        const errors = createResponse.deliveryCustomizationDelete.userErrors;
        throw new Error(`Failed to delete shipping customization: ${errors.map(e => e.message).join(', ')}`);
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
