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
    input?.paymentCustomization?.metafield?.value ?? "{}"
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
          const company = cart.buyerIdentity?.purchasingCompany?.company?.name;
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
  console.log("======result=======", JSON.stringify(result))
  if (result) {
    const paymentMethods = input.paymentMethods;
    switch (configuration.functionType) {
      case 'hide':
        if (configuration.paymentMethods && configuration.paymentMethods.length > 0) {
          const matchedIds = configuration.paymentMethods
            .map(config => {
              return paymentMethods.find(pm =>
                (parseInt(config.type) === 1 && pm.name === config.oldName) ||
                (parseInt(config.type) === 2 && pm.name.includes(config.oldName))
              )?.id;
            })
            .filter(Boolean);

          if (matchedIds.length > 0) {
            matchedIds.map((x) => {
              operations.push({
                paymentMethodHide: {
                  paymentMethodId: x
                }
              });
            })

          }
        }
        break;
      case 'rename':
        if (configuration.paymentMethods && configuration.paymentMethods.length > 0) {
          configuration.paymentMethods.forEach(config => {
            const matched = paymentMethods.find(pm =>
              (parseInt(config.type) === 1 && pm.name === config.oldName) ||
              (parseInt(config.type) === 2 && pm.name.includes(config.oldName))
            );

            if (matched) {
              operations.push({
                paymentMethodRename: {
                  paymentMethodId: matched.id,
                  name: config.newName
                }
              });
            }
          });
        }
        break;
      case 'reorder':
        if (configuration.paymentMethods && configuration.paymentMethods.length > 0) {
          const matchedIds = new Set();

          // 1. Add all matched from configuration list with correct order
          configuration.paymentMethods.forEach((config) => {
            const matched = paymentMethods.find(pm =>
                (parseInt(config.type) === 1 && pm.name === config.oldName) ||
                (parseInt(config.type) === 2 && pm.name.includes(config.oldName))
            );

            if (matched) {
              matchedIds.add(matched.id);
              operations.push({
                paymentMethodMove: {
                  paymentMethodId: matched.id,
                  index: (operations.length + 1) - 1
                }
              });
            }
          });

          // 2. Add remaining (unmatched) payment methods to the end
          paymentMethods.forEach(pm => {
            if (!matchedIds.has(pm.id)) {
              operations.push({
                paymentMethodMove: {
                  paymentMethodId: pm.id,
                  index:  operations.length
                }
              });
            }
          });
        }
        break;
    }
  }
  console.log("======result=======", JSON.stringify(operations))
  return {
    operations
  };
}