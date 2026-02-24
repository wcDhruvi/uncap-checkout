// @ts-check

/**
 * @typedef {import("../generated/api").RunInput} RunInput
 * @typedef {import("../generated/api").FunctionRunResult} FunctionRunResult
 */

/**
 * @type {FunctionRunResult}
 */
const NO_CHANGES = {
  operations: [],
};

export function run(input) {

  const operations = [];

  const configuration = JSON.parse(
      input?.deliveryCustomization?.metafield?.value ?? "{}"
  );

  // Early return if no configuration or if payment customization is not active
  if (!configuration) {
    return NO_CHANGES;
  }

  function evaluateConditions(data) {
    const conditions = configuration.conditions;
    const conditionType = configuration.conditionType; // "AND" or "OR"
    const cart = data.cart;
    const results = conditions.map(cond => {
      const type = parseInt(cond.type);
      const condition = parseInt(cond.condition || 1); // Default to includes if missing
      const subCondition = parseInt(cond.subCondition || 1);
      const values = Array.isArray(cond.values) ? cond.values : [cond.values];
      switch (type) {
        case 1: { // product.id
          const productIds = cart.lines.map(line => line.merchandise.product.id);
          if (subCondition === 1) {
            const isTrue = values.every(val => productIds.includes(val));
            return isTrue;
          } else {
            const isTrue = values.some(val => productIds.includes(val));
            return isTrue;
          }
        }
        case 2: { // vendor
          const vendors = cart.lines.map(line => line.merchandise.product.vendor);
          const isTrue = condition === 1
              ? values.some(val => vendors.includes(val))
              : values.some(val => !vendors.includes(val));
          return isTrue;
        }
        case 3: { // productType
          const types = cart.lines.map(line => line.merchandise.product.productType);
          const isTrue = condition === 1
              ? values.some(val => types.includes(val))
              : values.some(val => !types.includes(val));
          return isTrue;
        }
        case 4: { // totalAmount
          const total = parseFloat(cart.cost.totalAmount.amount);
          const compareVal = parseFloat(values[0]);
          const isTrue = compareCondition(total, compareVal, condition);
          return isTrue;
        }
        case 5: { // subtotalAmount
          const subtotal = parseFloat(cart.cost.subtotalAmount.amount);
          const compareVal = parseFloat(values[0]);
          const isTrue = compareCondition(subtotal, compareVal, condition);
          return isTrue;
        }
        case 6: { // total weight
          const weightSum = cart.lines.reduce((sum, line) => sum + (line.merchandise.weight || 0), 0);
          const compareVal = parseFloat(values[0]);
          const isTrue = compareCondition(weightSum, compareVal, condition);
          return isTrue;
        }
        case 7: { // countryCode
          const country = cart.deliveryGroups[0].deliveryAddress.countryCode.toLowerCase();
          const isTrue = condition === 1
              ? values.map(v => v.toLowerCase()).includes(country)
              : !values.map(v => v.toLowerCase()).includes(country);
          return isTrue;
        }
        case 8: { // provinceCode
          const province = cart.deliveryGroups[0].deliveryAddress.provinceCode.toLowerCase();
          const isTrue = condition === 1
              ? values.map(v => v.toLowerCase()).includes(province)
              : !values.map(v => v.toLowerCase()).includes(province);
          return isTrue;
        }
        case 9: { // zip
          debugger;
          const zip = cart.deliveryGroups[0].deliveryAddress.zip;
          const isTrue = condition === 1
              ? values.includes(zip)
              : !values.includes(zip);
          return isTrue;
        }
        case 10: { // city
          const city = cart.deliveryGroups[0].deliveryAddress.city.toLowerCase().replace(/\s/g, '_');
          const isTrue = condition === 1
              ? values.map(v => v.toLowerCase()).includes(city)
              : !values.map(v => v.toLowerCase()).includes(city);
          return isTrue;
        }
        case 11: { // hasAnyTag
          const hasTag = cart.buyerIdentity.customer.hasAnyTag;
          const isTrue = condition === 1
              ? values.includes(String(hasTag))
              : !values.includes(String(hasTag));
          return isTrue;
        }
        case 12: { // amountSpent
          debugger;
          const amountSpent = parseFloat(cart.buyerIdentity.customer.amountSpent.amount);
          const compareVal = parseFloat(values[0]);
          const isTrue = compareCondition(amountSpent, compareVal, condition);
          return isTrue;
        }
        case 13: { // purchasingCompany
          const company = cart.buyerIdentity.purchasingCompany.company.name;
          const isTrue = condition === 1
              ? values.includes(company)
              : !values.includes(company);
          return isTrue;
        }
        default:
          return false;
      }
    });
    return conditions.length > 0 ? conditionType === "AND" ? results.every(Boolean) : results.some(Boolean) : true;
  }

  function compareCondition(actual, expected, condition) {
    switch (condition) {
      case 3: return actual > expected;
      case 4: return actual >= expected;
      case 5: return actual < expected;
      case 6: return actual <= expected;
      default: return false;
    }
  }

  const result = evaluateConditions(input);

  if (result) {
    const shippingMethods = input.cart.deliveryGroups.filter(group => group).flatMap(group => group.deliveryOptions);

    switch (configuration.functionType) {
      case 'hide':
        if (configuration.shippingMethods && configuration.shippingMethods.length > 0) {
          const matchedIds = configuration.shippingMethods
              .map(config => {
                return shippingMethods.find(pm =>
                    (parseInt(config.type) === 1 && pm.title === config.oldName) ||
                    (parseInt(config.type) === 2 && pm.title.includes(config.oldName))
                )?.handle;
              })
              .filter(Boolean);

          if (matchedIds.length > 0) {
            matchedIds.map((x) => {
              operations.push({
                hide: {
                  deliveryOptionHandle: x
                }
              });
            })
          }
        }
        break;

      case 'rename':
        if (configuration.shippingMethods && configuration.shippingMethods.length > 0) {
          configuration.shippingMethods.forEach(config => {
            const matched = shippingMethods.find(pm =>
                (parseInt(config.type) === 1 && pm.title === config.oldName) ||
                (parseInt(config.type) === 2 && pm.title.includes(config.oldName))
            );

            if (matched) {
              operations.push({
                rename: {
                  deliveryOptionHandle: matched.handle,
                  title: config.newName
                }
              });
            }
          });
        }
        break;

      case 'reorder':
        if (configuration.shippingMethods && configuration.shippingMethods.length > 0) {

          const matchedIds = new Set();

          // 1. Add all matched from configuration list with correct order
          configuration.shippingMethods.forEach((config) => {
            const matched = shippingMethods.find(pm =>
                (parseInt(config.type) === 1 && pm.title === config.oldName) ||
                (parseInt(config.type) === 2 && pm.title.includes(config.oldName))
            );

            if (matched) {
              matchedIds.add(matched.handle);
              operations.push({
                move: {
                  deliveryOptionHandle: matched.handle,
                  index: (operations.length + 1) - 1
                }
              });
            }
          });

          shippingMethods.forEach(pm => {
            if (!matchedIds.has(pm.handle)) {
              operations.push({
                move: {
                  deliveryOptionHandle: pm.handle,
                  index: (operations.length + 1) - 1
                }
              });
            }
          });
        }
        break;
    }
  }
  console.log("====operations====", JSON.stringify(operations))
  return {
    operations
  };
}