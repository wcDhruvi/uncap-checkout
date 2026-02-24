import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "shopifyCollect" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v1",
  storageKey: "DataModel-Shopify-Collect",
  fields: {
    position: {
      type: "number",
      storageKey:
        "ModelField-DataModel-Shopify-Collect-position::FieldStorageEpoch-DataModel-Shopify-Collect-position-initial",
    },
    shopifyCreatedAt: {
      type: "dateTime",
      includeTime: true,
      storageKey:
        "ModelField-DataModel-Shopify-Collect-created_at::FieldStorageEpoch-DataModel-Shopify-Collect-created_at-initial",
    },
    shopifyUpdatedAt: {
      type: "dateTime",
      includeTime: true,
      storageKey:
        "ModelField-DataModel-Shopify-Collect-updated_at::FieldStorageEpoch-DataModel-Shopify-Collect-updated_at-initial",
    },
    sortValue: {
      type: "string",
      storageKey:
        "ModelField-DataModel-Shopify-Collect-sort_value::FieldStorageEpoch-DataModel-Shopify-Collect-sort_value-initial",
    },
  },
  shopify: { fields: ["customCollection", "product", "shop"] },
};
