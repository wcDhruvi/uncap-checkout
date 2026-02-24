import {
  Card,
  Text,
  BlockStack,
  Box,
  InlineStack,
  SkeletonDisplayText, ActionList, Divider
} from "@shopify/polaris";
import { AutoButton } from "@gadgetinc/react/auto/polaris";
import { api } from "../api";
import { useContext, useState } from "react";
import { ShopContext } from "../providers";
import { trialCalculations } from "../utilities";
import { CheckCircleIcon } from '@shopify/polaris-icons';

export default ({ id, name, description, monthlyPrice, trialDays }) => {
  const { shop } = useContext(ShopContext);
  const [disabled, setDisabled] = useState(false);

  return (

    <Card padding={"0"}>
      <Box padding={"400"}>
        <BlockStack gap={"200"}>
          <Text variant="headingLg" as="h5">
            {name}
          </Text>
          <BlockStack gap={"100"}>
            <InlineStack >
              <Text tone={"success"} alignment={"end"} variant="heading2xl" as="h3">
                ${monthlyPrice}
              </Text>
              <BlockStack align={"end"}>
                <Text alignment={"end"}>/ month</Text>
              </BlockStack>
            </InlineStack>

            <Text as="p" tone="subdued">{
              trialCalculations(
                shop?.usedTrialMinutes,
                shop?.usedTrialMinutesUpdatedAt,
                new Date(),
                trialDays
              ).availableTrialDays
            } days trial</Text>

            <span>
              <AutoButton
                action={api.shopifyShop.subscribe}
                disabled={shop?.AppPlan?.id === id || disabled}
                onSuccess={({ data }) => {
                  setDisabled(true);
                  open(data?.confirmationUrl, "_top");
                }}
                variables={{ id: shop?.id ?? "", planId: id }}
                children={shop?.AppPlan?.id ? "Activated" : "Activate"}
              />

            </span>
          </BlockStack>
        </BlockStack>
      </Box>
      <Divider borderColor="border" />
      <Box padding={""}>
        <ActionList
          actionRole="menuitem"
          sections={[
            {
              items: [
                { content: 'Rename payment method', icon: CheckCircleIcon, },
                { content: 'Reorder payment method', icon: CheckCircleIcon },
                { content: 'Hide payment method', icon: CheckCircleIcon },
                { content: 'Rename shipping method', icon: CheckCircleIcon },
                { content: 'Reorder shipping method', icon: CheckCircleIcon },
                { content: 'Hide shipping method', icon: CheckCircleIcon },
              ],
            },
          ]}
        />
      </Box>
    </Card>


  );
};
