import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "shopifyProvince" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v2",
  storageKey: "DataModel-Shopify-Province",
  fields: {
    code: {
      type: "string",
      storageKey:
        "ModelField-DataModel-Shopify-Province-code::FieldStorageEpoch-DataModel-Shopify-Province-code-initial",
      filterIndex: false,
      searchIndex: false,
    },
    country: {
      type: "belongsTo",
      parent: { model: "shopifyCountry" },
      storageKey:
        "ModelField-Shopify-Province-Country::FieldStorageEpoch-DataModel-Shopify-Province-country_id-initial",
      searchIndex: false,
    },
    name: {
      type: "string",
      storageKey:
        "ModelField-DataModel-Shopify-Province-name::FieldStorageEpoch-DataModel-Shopify-Province-name-initial",
      filterIndex: false,
      searchIndex: false,
    },
    shop: {
      type: "belongsTo",
      parent: { model: "shopifyShop" },
      storageKey:
        "ModelField-Shopify-Province-Shop::FieldStorageEpoch-DataModel-Shopify-Province-shop_id-initial",
      searchIndex: false,
    },
    tax: {
      type: "number",
      storageKey:
        "ModelField-DataModel-Shopify-Province-tax::FieldStorageEpoch-DataModel-Shopify-Province-tax-initial",
      filterIndex: false,
      searchIndex: false,
    },
    taxName: {
      type: "string",
      storageKey:
        "ModelField-DataModel-Shopify-Province-tax_name::FieldStorageEpoch-DataModel-Shopify-Province-tax_name-initial",
      filterIndex: false,
      searchIndex: false,
    },
    taxPercentage: {
      type: "number",
      storageKey:
        "ModelField-DataModel-Shopify-Province-tax_percentage::FieldStorageEpoch-DataModel-Shopify-Province-tax_percentage-initial",
      filterIndex: false,
      searchIndex: false,
    },
    taxType: {
      type: "enum",
      acceptMultipleSelections: false,
      acceptUnlistedOptions: false,
      options: ["normal", "harmonized", "compounded"],
      storageKey:
        "ModelField-DataModel-Shopify-Province-tax_type::FieldStorageEpoch-DataModel-Shopify-Province-tax_type-initial",
      filterIndex: false,
      searchIndex: false,
    },
  },
  searchIndex: false,
};
