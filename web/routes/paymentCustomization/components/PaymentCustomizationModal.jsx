
import { useState } from 'react';
import { ResourceList, ResourceItem, Button, Text, Icon, InlineStack, Box, InlineGrid, Modal, BlockStack } from '@shopify/polaris';
import { ChevronRightIcon } from '@shopify/polaris-icons';

const PaymentCustomizationModal = () => {

  //List of update payment method 
  //TODO : update the url based on component created
  const paymentMethodList = [
    {
      id: '1',
      title: 'Hide Payment Method',
      description: 'Hide payment methods based on order totals',
      url: '/payments/hide/new'
    },
    {
      id: '2',
      title: 'Change Name of Payment Method',
      description: 'Update the name of a specific payment method',
      url: '/payments/rename/new'
    },
    {
      id: '3',
      title: 'Reorder Payment Method',
      description: 'Control the order in which your payment methods are displayed',
      url: '/payments/reorder/new'
    },
  ];

  return (
    <ResourceList
      items={paymentMethodList}
      renderItem={(item) => (
        <ResourceItem id={item.id} url={item.url} >
          <InlineStack align='space-between' blockAlign='center'>
            <BlockStack>
              <Text variant="bodyMd" fontWeight="bold">{item.title}</Text>
              <p>{item.description}</p>
            </BlockStack>
            <Button icon={<Icon source={ChevronRightIcon} />} variant="plain" />
          </InlineStack>
        </ResourceItem >
      )}
    />
  );
};

export default PaymentCustomizationModal;
