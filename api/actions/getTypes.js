/** @type { ActionRun } */
export const run = async ({ params, logger, api, connections }) => {
  try {



    let shopId = params.shopId;
    if (!shopId) {

      shopId = connections.shopify.currentShopId;
      logger.info(`No shopId in params, using current shop ID: ${shopId}`);
    }

    if (!shopId) {
      logger.error("No shop ID found in params or connection context");
      return { error: "No shop ID found" };
    }

    // Fetch all products for this shop
    logger.info(`Fetching products for shop ${shopId}`);
    const products = await api.shopifyProduct.findMany({
      filter: {
        shopId: { equals: shopId }
      },
      select: {
        id: true,
        productType: true,
        vendor: true
      }
    });



    logger.info(`Retrieved ${products.length} products`);

    // Extract unique product types
    const productTypes = [...new Set(products.map(product => product.productType).filter(Boolean))];

    // Extract unique vendors
    const vendors = [...new Set(products.map(product => product.vendor).filter(Boolean))];

    // Fetch company information
    logger.info(`Fetching company information for shop ${shopId}`);
    const companies = await api.shopifyCompany.findMany({
      filter: {
        shopId: { equals: shopId }
      },
      select: {
        id: true,
        name: true,
        contactCount: true,
        totalSpent: true
      }
    });
    const customers = await api.shopifyCustomer.findMany({
      filter: {
        shopId: { equals: shopId }
      },
      select: {
        tags: true
      }
    });
    // Process tags safely, handling cases where tags might be null, undefined, or different formats
    const allTags = customers.flatMap(customer => {
      // Skip if tags don't exist
      if (!customer.tags) return [];
      
      // If tags is already an array, use it directly
      if (Array.isArray(customer.tags)) return customer.tags;
      
      // If tags is a string, split by comma and trim
      if (typeof customer.tags === 'string') {
        return customer.tags.split(',').map(tag => tag.trim()).filter(Boolean);
      }
      
      // Fallback for any other unexpected format
      return [];
    });
    const customerTags = [...new Set(allTags)];
    logger.info(`Retrieved ${companies.length} companies`);

    // Return the structured data
    return {
      productTypes,
      vendors,
      companies,
      customerTags
    };

  } catch (error) {
    logger.error(`Error in getTypes action: ${error.message}`, { error });
    throw error;
  }
};

/** @type { ActionOptions } */
export const options = {
  permits: ["system-admin", "unauthenticated", "shopify-app-users", "shopify-storefront-customers"]
};