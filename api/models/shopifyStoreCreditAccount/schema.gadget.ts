import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "shopifyStoreCreditAccount" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v2",
  storageKey: "DataModel-Shopify-StoreCreditAccount",
  fields: {
    owner: {
      type: "belongsTo",
      parent: { model: "shopifyCustomer" },
      storageKey:
        "ModelField-Shopify-StoreCreditAccount-Customer::FieldStorageEpoch-DataModel-Shopify-StoreCreditAccount-owner-initial",
      searchIndex: false,
    },
  },
  searchIndex: false,
  shopify: {
    fields: {
      balance: { filterIndex: false, searchIndex: false },
      customer: { searchIndex: false },
      shop: { searchIndex: false },
    },
  },
};
