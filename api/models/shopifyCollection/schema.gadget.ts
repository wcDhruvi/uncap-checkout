import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "shopifyCollection" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v1",
  storageKey: "DataModel-Shopify-Collection",
  fields: {
    disjunctive: {
      type: "boolean",
      storageKey:
        "ModelField-DataModel-Shopify-Collection-disjunctive::FieldStorageEpoch-DataModel-Shopify-Collection-disjunctive-initial",
    },
    sortOrder: {
      type: "string",
      storageKey:
        "ModelField-DataModel-Shopify-Collection-sort_order::FieldStorageEpoch-DataModel-Shopify-Collection-sort_order-initial",
    },
  },
  shopify: {
    fields: [
      "body",
      "collectionType",
      "handle",
      "image",
      "products",
      "publishedAt",
      "publishedScope",
      "rules",
      "shop",
      "shopifyUpdatedAt",
      "templateSuffix",
      "title",
    ],
  },
};
