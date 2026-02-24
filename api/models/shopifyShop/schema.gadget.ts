import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "shopifyShop" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v1",
  storageKey: "DataModel-Shopify-Shop",
  fields: {
    AppPlan: {
      type: "belongsTo",
      parent: { model: "AppPlan" },
      storageKey: "Mh-LDrnk6ing",
    },
    activeRecurringSubscriptionId: {
      type: "string",
      storageKey: "Ztwqk0B21QUW",
    },
    checkoutApiSupported: {
      type: "boolean",
      storageKey:
        "ModelField-DataModel-Shopify-Shop-checkout_api_supported::FieldStorageEpoch-DataModel-Shopify-Shop-checkout_api_supported-initial",
    },
    confirmationUrl: { type: "string", storageKey: "YoOKkamhdiSg" },
    cookieConsentLevel: {
      type: "string",
      storageKey:
        "ModelField-DataModel-Shopify-Shop-cookie_consent_level::FieldStorageEpoch-DataModel-Shopify-Shop-cookie_consent_level-initial",
    },
    countries: {
      type: "hasMany",
      children: { model: "shopifyCountry", belongsToField: "shop" },
      storageKey:
        "ModelField-Shopify-Shop-Countries::FieldStorageEpoch-DataModel-Shopify-Shop-ModelField-Shopify-Shop-Countries-initial",
    },
    currency: {
      type: "string",
      storageKey:
        "ModelField-DataModel-Shopify-Shop-currency::FieldStorageEpoch-DataModel-Shopify-Shop-currency-initial",
    },
    eligibleForCardReaderGiveaway: {
      type: "boolean",
      storageKey:
        "ModelField-DataModel-Shopify-Shop-eligible_for_card_reader_giveaway::FieldStorageEpoch-DataModel-Shopify-Shop-eligible_for_card_reader_giveaway-initial",
    },
    enabledPresentmentCurrencies: {
      type: "json",
      storageKey:
        "ModelField-DataModel-Shopify-Shop-enabled_presentment_currencies::FieldStorageEpoch-DataModel-Shopify-Shop-enabled_presentment_currencies-initial",
    },
    forceSsl: {
      type: "boolean",
      storageKey:
        "ModelField-DataModel-Shopify-Shop-force_ssl::FieldStorageEpoch-DataModel-Shopify-Shop-force_ssl-initial",
    },
    paymentCustomizations: {
      type: "hasMany",
      children: {
        model: "paymentCustomizations",
        belongsToField: "shop",
      },
      storageKey: "RyQzfWgBY0sc",
    },
    provinces: {
      type: "hasMany",
      children: { model: "shopifyProvince", belongsToField: "shop" },
      storageKey:
        "ModelField-Shopify-Shop-Provinces::FieldStorageEpoch-DataModel-Shopify-Shop-ModelField-Shopify-Shop-Provinces-initial",
    },
    shippingCustomizations: {
      type: "hasMany",
      children: {
        model: "shippingCustomizations",
        belongsToField: "shop",
      },
      storageKey: "jb4CWZZF12BJ",
    },
    usedTrialMinutes: { type: "number", storageKey: "aJamUxJQdtVP" },
    usedTrialMinutesUpdatedAt: {
      type: "dateTime",
      includeTime: true,
      storageKey: "WKFOSX6ADhGp",
    },
    weightUnit: {
      type: "string",
      storageKey:
        "ModelField-DataModel-Shopify-Shop-weight_unit::FieldStorageEpoch-DataModel-Shopify-Shop-weight_unit-initial",
    },
  },
  shopify: {
    fields: [
      "address1",
      "address2",
      "appInstallations",
      "appSubscriptions",
      "carrierServices",
      "catalog",
      "checkouts",
      "city",
      "collections",
      "collects",
      "company",
      "companyContact",
      "companyContactRoleAssignment",
      "country",
      "countryCode",
      "countryName",
      "countyTaxes",
      "customerAccountsV2",
      "customerAddresses",
      "customerEmail",
      "customerMergeables",
      "customers",
      "domain",
      "eligibleForPayments",
      "email",
      "files",
      "finances",
      "gdprRequests",
      "googleAppsDomain",
      "googleAppsLoginEnabled",
      "hasDiscounts",
      "hasGiftCards",
      "hasStorefront",
      "ianaTimezone",
      "latitude",
      "locations",
      "longitude",
      "marketingSmsContentEnabledAtCheckout",
      "moneyFormat",
      "moneyInEmailsFormat",
      "moneyWithCurrencyFormat",
      "moneyWithCurrencyInEmailsFormat",
      "multiLocationEnabled",
      "myshopifyDomain",
      "name",
      "passwordEnabled",
      "phone",
      "plan",
      "planDisplayName",
      "planName",
      "preLaunchEnabled",
      "primaryLocale",
      "primaryLocation",
      "productMedia",
      "productOptions",
      "productVariantMedia",
      "productVariants",
      "products",
      "province",
      "provinceCode",
      "requiresExtraPaymentsAgreement",
      "setupRequired",
      "shopOwner",
      "shopifyCreatedAt",
      "shopifyUpdatedAt",
      "source",
      "storeCreditAccount",
      "syncs",
      "taxShipping",
      "taxesIncluded",
      "timezone",
      "transactionalSmsDisabled",
      "zipCode",
    ],
  },
};
