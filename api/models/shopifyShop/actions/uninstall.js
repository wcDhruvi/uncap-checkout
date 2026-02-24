import { applyParams, save, ActionOptions } from "gadget-server";
import { preventCrossShopDataAccess } from "gadget-server/shopify";

/** @type { ActionRun } */
export const run = async ({ params, record, logger, api, connections }) => {
  applyParams(params, record);
  await preventCrossShopDataAccess(params, record);
  await save(record);
};

/** @type { ActionOnSuccess } */
export const onSuccess = async ({ params, record, logger, api, connections }) => {
  // Your logic goes here
  try {
    await api.internal.shopifyShop.update(record.id, {
      AppPlan: { _link: null }
    });
    logger.info(`Used internal API to force planId to null`);
  } catch (internalError) {
    logger.error(`Internal API update failed: ${internalError.message}`, { error: internalError });
  }
};

/** @type { ActionOptions } */
export const options = { actionType: "update" };
