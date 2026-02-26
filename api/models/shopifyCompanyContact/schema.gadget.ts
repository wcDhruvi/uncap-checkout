import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "shopifyCompanyContact" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v2",
  storageKey: "DataModel-Shopify-CompanyContact",
  fields: {},
  searchIndex: false,
  shopify: {
    fields: {
      company: { searchIndex: false },
      customer: { searchIndex: false },
      isMainContact: { filterIndex: false, searchIndex: false },
      lifetimeDuration: { filterIndex: false, searchIndex: false },
      locale: { filterIndex: false, searchIndex: false },
      mainContactForCompany: true,
      roleAssignments: true,
      shop: { searchIndex: false },
      shopifyCreatedAt: { filterIndex: false, searchIndex: false },
      shopifyUpdatedAt: { filterIndex: false, searchIndex: false },
      title: { filterIndex: false, searchIndex: false },
    },
  },
};
