import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "shopifyShop" model, go to https://uncap-checkout.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v2",
  storageKey: "DataModel-Shopify-Shop",
  fields: {
    AppPlan: {
      type: "belongsTo",
      parent: { model: "AppPlan" },
      storageKey: "Mh-LDrnk6ing",
      searchIndex: false,
    },
    activeRecurringSubscriptionId: {
      type: "string",
      storageKey: "Ztwqk0B21QUW",
      filterIndex: false,
      searchIndex: false,
    },
    checkoutApiSupported: {
      type: "boolean",
      storageKey:
        "ModelField-DataModel-Shopify-Shop-checkout_api_supported::FieldStorageEpoch-DataModel-Shopify-Shop-checkout_api_supported-initial",
      filterIndex: false,
      searchIndex: false,
    },
    confirmationUrl: {
      type: "string",
      storageKey: "YoOKkamhdiSg",
      filterIndex: false,
      searchIndex: false,
    },
    cookieConsentLevel: {
      type: "string",
      storageKey:
        "ModelField-DataModel-Shopify-Shop-cookie_consent_level::FieldStorageEpoch-DataModel-Shopify-Shop-cookie_consent_level-initial",
      filterIndex: false,
      searchIndex: false,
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
      filterIndex: false,
      searchIndex: false,
    },
    eligibleForCardReaderGiveaway: {
      type: "boolean",
      storageKey:
        "ModelField-DataModel-Shopify-Shop-eligible_for_card_reader_giveaway::FieldStorageEpoch-DataModel-Shopify-Shop-eligible_for_card_reader_giveaway-initial",
      filterIndex: false,
      searchIndex: false,
    },
    enabledPresentmentCurrencies: {
      type: "json",
      storageKey:
        "ModelField-DataModel-Shopify-Shop-enabled_presentment_currencies::FieldStorageEpoch-DataModel-Shopify-Shop-enabled_presentment_currencies-initial",
      filterIndex: false,
      searchIndex: false,
    },
    forceSsl: {
      type: "boolean",
      storageKey:
        "ModelField-DataModel-Shopify-Shop-force_ssl::FieldStorageEpoch-DataModel-Shopify-Shop-force_ssl-initial",
      filterIndex: false,
      searchIndex: false,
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
    usedTrialMinutes: {
      type: "number",
      storageKey: "aJamUxJQdtVP",
      filterIndex: false,
      searchIndex: false,
    },
    usedTrialMinutesUpdatedAt: {
      type: "dateTime",
      includeTime: true,
      storageKey: "WKFOSX6ADhGp",
      filterIndex: false,
      searchIndex: false,
    },
    weightUnit: {
      type: "string",
      storageKey:
        "ModelField-DataModel-Shopify-Shop-weight_unit::FieldStorageEpoch-DataModel-Shopify-Shop-weight_unit-initial",
      filterIndex: false,
      searchIndex: false,
    },
  },
  shopify: {
    fields: {
      address1: { filterIndex: false, searchIndex: false },
      address2: { filterIndex: false, searchIndex: false },
      appInstallations: true,
      appSubscriptions: true,
      carrierServices: true,
      catalog: true,
      checkouts: true,
      city: { filterIndex: false, searchIndex: false },
      collections: true,
      collects: true,
      company: true,
      companyContact: true,
      companyContactRoleAssignment: true,
      country: { filterIndex: false, searchIndex: false },
      countryCode: { filterIndex: false, searchIndex: false },
      countryName: { filterIndex: false, searchIndex: false },
      countyTaxes: { filterIndex: false, searchIndex: false },
      customerAccountsV2: { filterIndex: false, searchIndex: false },
      customerAddresses: true,
      customerEmail: { filterIndex: false, searchIndex: false },
      customerMergeables: true,
      customers: true,
      domain: { filterIndex: false, searchIndex: false },
      eligibleForPayments: { filterIndex: false, searchIndex: false },
      email: { filterIndex: false, searchIndex: false },
      files: true,
      finances: { filterIndex: false, searchIndex: false },
      gdprRequests: true,
      googleAppsDomain: { filterIndex: false, searchIndex: false },
      googleAppsLoginEnabled: {
        filterIndex: false,
        searchIndex: false,
      },
      hasDiscounts: { filterIndex: false, searchIndex: false },
      hasGiftCards: { filterIndex: false, searchIndex: false },
      hasStorefront: { filterIndex: false, searchIndex: false },
      ianaTimezone: { filterIndex: false, searchIndex: false },
      latitude: { filterIndex: false, searchIndex: false },
      locations: true,
      longitude: { filterIndex: false, searchIndex: false },
      marketingSmsContentEnabledAtCheckout: {
        filterIndex: false,
        searchIndex: false,
      },
      moneyFormat: { filterIndex: false, searchIndex: false },
      moneyInEmailsFormat: { filterIndex: false, searchIndex: false },
      moneyWithCurrencyFormat: {
        filterIndex: false,
        searchIndex: false,
      },
      moneyWithCurrencyInEmailsFormat: {
        filterIndex: false,
        searchIndex: false,
      },
      multiLocationEnabled: {
        filterIndex: false,
        searchIndex: false,
      },
      myshopifyDomain: { searchIndex: false },
      name: { filterIndex: false, searchIndex: false },
      passwordEnabled: { filterIndex: false, searchIndex: false },
      phone: { filterIndex: false, searchIndex: false },
      plan: { filterIndex: false, searchIndex: false },
      planDisplayName: { filterIndex: false, searchIndex: false },
      planName: { filterIndex: false, searchIndex: false },
      planPublicDisplayName: true,
      preLaunchEnabled: { filterIndex: false, searchIndex: false },
      primaryLocale: { filterIndex: false, searchIndex: false },
      primaryLocation: { searchIndex: false },
      productMedia: true,
      productOptions: true,
      productVariantMedia: true,
      productVariants: true,
      products: true,
      province: { filterIndex: false, searchIndex: false },
      provinceCode: { filterIndex: false, searchIndex: false },
      requiresExtraPaymentsAgreement: {
        filterIndex: false,
        searchIndex: false,
      },
      setupRequired: { filterIndex: false, searchIndex: false },
      shopAddress: { filterIndex: false, searchIndex: false },
      shopOwner: { filterIndex: false, searchIndex: false },
      shopifyCreatedAt: { filterIndex: false, searchIndex: false },
      shopifyUpdatedAt: { filterIndex: false, searchIndex: false },
      source: { filterIndex: false, searchIndex: false },
      storeCreditAccount: true,
      syncs: true,
      taxShipping: { filterIndex: false, searchIndex: false },
      taxesIncluded: { filterIndex: false, searchIndex: false },
      timezone: { filterIndex: false, searchIndex: false },
      transactionalSmsDisabled: {
        filterIndex: false,
        searchIndex: false,
      },
      zipCode: { filterIndex: false, searchIndex: false },
    },
  },
};
