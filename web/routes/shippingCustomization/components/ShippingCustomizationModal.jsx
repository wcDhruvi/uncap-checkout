
import { useState } from 'react';
import { ResourceList, ResourceItem, Button, Text, Icon, InlineStack, Box, InlineGrid, Modal, BlockStack } from '@shopify/polaris';
import { ChevronRightIcon } from '@shopify/polaris-icons';

const ShippingCustomizationModal = () => {

  //TODO : update the url based on component created
  const shippingMethodList = [
    {
      id: '1',
      title: 'Hide Shipping Method',
      description: 'Hide shipping methods based on order totals',
      url: '/shipping/hide/new'
    },
    {
      id: '2',
      title: 'Change Name of Shipping Method',
      description: 'Update the name of a specific shipping method',
      url: '/shipping/rename/new'
    },
    {
      id: '3',
      title: 'Reorder Shipping Method',
      description: 'Control the order in which your shipping methods are displayed',
      url: '/shipping/reorder/new'
    },
  ];

  return (
    <ResourceList
      items={shippingMethodList}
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

export default ShippingCustomizationModal;
