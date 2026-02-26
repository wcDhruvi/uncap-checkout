import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "shopifyCarrierService" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v2",
  storageKey: "DataModel-Shopify-CarrierService",
  fields: {
    carrierServiceType: {
      type: "enum",
      acceptMultipleSelections: false,
      acceptUnlistedOptions: false,
      options: ["legacy", "api"],
      storageKey:
        "ModelField-DataModel-Shopify-CarrierService-carrier_service_type::FieldStorageEpoch-DataModel-Shopify-CarrierService-carrier_service_type-initial",
      filterIndex: false,
      searchIndex: false,
    },
    format: {
      type: "enum",
      default: "json",
      acceptMultipleSelections: false,
      acceptUnlistedOptions: false,
      options: ["json", "xml"],
      storageKey:
        "ModelField-DataModel-Shopify-CarrierService-format::FieldStorageEpoch-DataModel-Shopify-CarrierService-format-initial",
      filterIndex: false,
      searchIndex: false,
    },
  },
  searchIndex: false,
  shopify: {
    fields: {
      active: { filterIndex: false, searchIndex: false },
      callbackUrl: { filterIndex: false, searchIndex: false },
      name: { filterIndex: false, searchIndex: false },
      serviceDiscovery: { filterIndex: false, searchIndex: false },
      shop: { searchIndex: false },
    },
  },
};
