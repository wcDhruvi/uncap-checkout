import { Layout, Page, Modal, Card, Text, InlineStack, ButtonGroup, Button, Banner, Badge } from "@shopify/polaris";
import { useState, useCallback, useContext } from 'react';
import PaymentCustomizationModal from "./components/PaymentCustomizationModal";
import { api } from "../../api";
import { AutoTable } from "@gadgetinc/react/auto/polaris";
import { EditIcon, DeleteIcon } from "@shopify/polaris-icons";
import { useAction, useFindMany } from "@gadgetinc/react";
import { ShopContext } from "../../providers";
import { useNavigate } from "react-router";

const PaymentCustomizationPage = () => {

  const { setToastContent } = useContext(ShopContext);

  const [{ data: countList }] = useFindMany(api.paymentCustomizations, {
    filter: { status: { equals: true } },
    select: { id: true, status: true }
  });

  //payment Customizations count
  const pcCount = countList?.length || 0;

  const [{ fetching: isDeleting }, deletePaymentCustomization] = useAction(api.paymentCustomizations.delete);

  // state for create Customization modal visibility
  const [isModalVisiable, setIsModalVisiable] = useState(false);
  const navigate = useNavigate();

  //toggle the create Customization modal visibility
  const toggleModalVisibility = useCallback(() => setIsModalVisiable(!isModalVisiable), [isModalVisiable]);

  const onDeletePaymentCustomization = async (id) => {
    try {
      const result = await deletePaymentCustomization({ id: id });
      setToastContent({
        active: true,
        message: 'Payment Customization successfully deleted',
        error: false
      });
    } catch (error) {
      setToastContent({
        active: true,
        message: error.message || 'Failed to delete Payment Customization',
        error: true
      });
    }
  };

  const TypeBadge = (type) => {
    let badgeType = "complete";

    switch (type) {
      case 'reorder':
        badgeType = "attention";
        break;
      case 'rename':
        badgeType = "warning";
        break;
      case 'hide':
        badgeType = "critical";
        break;
      default:
        badgeType = "complete";
        break;
    }

    return <Badge tone={badgeType}>
      <p className="capitalize">
        {type}
      </p>
    </Badge>;
  };


  return (
    <Page
      title="Payment Customizations"
      primaryAction={{ content: 'Create Customization', onAction: toggleModalVisibility, disabled: pcCount >= 5 }}
    >
      <Layout>
        <Layout.Section>
          <Banner title="Customization Limit" >
            <Text variant="bodyMd">Shopify allows maximum of 5 Payment Customization Functions at the same time, including those from the Uncap Checkout app and other apps. You currently have <strong> {pcCount} rules created with Uncap Checkout</strong>
              . Please ensure your total number of active rules stays within Shopify's limit.
            </Text>
          </Banner>
          <Modal
            open={isModalVisiable}
            onClose={toggleModalVisibility}
            title="Select A Customization"
          >
            <PaymentCustomizationModal />
          </Modal>
        </Layout.Section>
        <Layout.Section>
          <Card padding="0">
            <AutoTable model={api.paymentCustomizations}
              selectable={false}
              searchable={false}
              paginate={true}
              initialSort={{ createdAt: "Descending" }}
              columns={[
                {
                  header: "Title",
                  render: ({ record }) => <Text>{record.title}</Text>
                },
                {
                  header: "Type",
                  render: ({ record }) => {
                    return TypeBadge(record.functionType);
                  }
                },
                {
                  header: "Status",
                  render: ({ record }) => {
                    return <>
                      {record.status ? <Badge tone="success">Active</Badge> : <Badge tone="info">Draft</Badge>}
                    </>;
                  }
                },
                {
                  header: <InlineStack align="end">Action</InlineStack>,
                  style: { maxWidth: "100%", paddingRight: "12px" },
                  render: ({ record }) => <InlineStack align="end" gap="200">
                    <ButtonGroup>
                      <Button icon={EditIcon}
                        onClick={() => navigate(`/payments/${record.functionType}/${record.id}`)}
                      />
                      <Button
                        icon={DeleteIcon}
                        destructive
                        tone="critical"
                        disabled={isDeleting}
                        onClick={() => onDeletePaymentCustomization(record.id)}
                      />
                    </ButtonGroup>
                  </InlineStack>
                },
              ]}
            />
          </Card>
        </Layout.Section>
      </Layout>
    </Page >
  );
};

export default PaymentCustomizationPage;