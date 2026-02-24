import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "shopifyCompany" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v1",
  storageKey: "DataModel-Shopify-Company",
  fields: {},
  shopify: {
    fields: [
      "contactCount",
      "contactRoleAssignments",
      "contacts",
      "contactsCount",
      "customerSince",
      "externalId",
      "lifetimeDuration",
      "locationsCount",
      "mainContact",
      "name",
      "note",
      "ordersCount",
      "shop",
      "shopifyCreatedAt",
      "shopifyUpdatedAt",
      "totalSpent",
    ],
  },
};
