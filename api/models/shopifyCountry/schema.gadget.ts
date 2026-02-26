import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "shopifyCountry" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v2",
  storageKey: "DataModel-Shopify-Country",
  fields: {
    code: {
      type: "string",
      storageKey:
        "ModelField-DataModel-Shopify-Country-code::FieldStorageEpoch-DataModel-Shopify-Country-code-initial",
      filterIndex: false,
      searchIndex: false,
    },
    name: {
      type: "string",
      storageKey:
        "ModelField-DataModel-Shopify-Country-name::FieldStorageEpoch-DataModel-Shopify-Country-name-initial",
      filterIndex: false,
      searchIndex: false,
    },
    provinces: {
      type: "hasMany",
      children: {
        model: "shopifyProvince",
        belongsToField: "country",
      },
      storageKey:
        "ModelField-DataModel-Shopify-Country-provinces::FieldStorageEpoch-DataModel-Shopify-Country-provinces-initial",
    },
    shop: {
      type: "belongsTo",
      parent: { model: "shopifyShop" },
      storageKey:
        "ModelField-Shopify-Country-Shop::FieldStorageEpoch-DataModel-Shopify-Country-shop_id-initial",
      searchIndex: false,
    },
    tax: {
      type: "number",
      storageKey:
        "ModelField-DataModel-Shopify-Country-tax::FieldStorageEpoch-DataModel-Shopify-Country-tax-initial",
      filterIndex: false,
      searchIndex: false,
    },
  },
  searchIndex: false,
};
