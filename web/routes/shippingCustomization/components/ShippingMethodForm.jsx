import React from "react";
import { Select, TextField, Button, Box, Grid, InlineStack, Text, Icon, BlockStack } from '@shopify/polaris';
import { DeleteIcon, PlusIcon } from '@shopify/polaris-icons';

const ShippingMethodForm = ({ data, setData, errors, onValidate }) => {

  const isRenameType = data.functionType === "rename"

  const options = [
    { label: 'Name is exactly', value: "1" },
    { label: 'Name contains', value: "2" },
  ];

  const handleAddPaymentMethod = () => {
    const isValid = onValidate(true);
    if (!isValid) {
      return; // If validation fails, prevent form submission
    } else {
      const newMethod = { type: "1", oldName: "", newName: "" };
      setData(prevData => ({
        ...prevData,
        shippingMethods: [...prevData.shippingMethods, newMethod]
      }));
    }
  };

  const handleUpdatePaymentMethod = (index, key, value) => {
    const updatedMethods = [...data.shippingMethods];
    updatedMethods[index][key] = value;

    setData(prevData => ({
      ...prevData,
      shippingMethods: updatedMethods,
    }));
  };

  const handleDeletePaymentMethod = (index) => {
    const updatedMethods = data.shippingMethods.filter((_, i) => i !== index);
    setData(prevData => ({
      ...prevData,
      shippingMethods: updatedMethods,
    }));
  };

  return (
    <BlockStack gap='300'>
      {data.shippingMethods.map((method, index) => (
        <InlineStack gap='200' blockAlign="center" key={index}>
          <div className="flex-grow-1">
            <BlockStack gap='200'>
              <Grid>
                {/* Select type */}
                <Grid.Cell columnSpan={{ xs: 6, sm: 2, md: 2, lg: 4, xl: 4 }}>
                  <InlineStack gap='100'>
                    {data.functionType === 'reorder' && <Text variant="bodyLg" tone="subdued">#{index + 1}</Text>}
                    <div className="flex-grow-1">
                      <Select
                        options={options}
                        value={method.type}
                        onChange={(value) => handleUpdatePaymentMethod(index, 'type', value)}
                      />
                    </div>
                  </InlineStack>

                </Grid.Cell>

                {/* Old name input */}
                <Grid.Cell columnSpan={{ xs: 6, sm: 4, md: 4, lg: 8, xl: 8 }}>
                  <TextField
                    placeholder={`${isRenameType ? 'Old' : 'Enter'} Shipping Method Name`}
                    value={method.oldName}
                    onChange={(value) => handleUpdatePaymentMethod(index, 'oldName', value)}
                    error={errors[`oldName${index}`]}
                    required
                  />
                </Grid.Cell>
              </Grid>

              {
                isRenameType && <Grid>
                  <Grid.Cell columnSpan={{ xs: 6, sm: 2, md: 2, lg: 4, xl: 4 }}>
                    <div className='d-flex align-items-center h-full justify-content-end'>
                      <Text alignment='end' variant='bodyMd'>Rename to</Text>
                    </div>
                  </Grid.Cell>

                  <Grid.Cell columnSpan={{ xs: 6, sm: 4, md: 4, lg: 8, xl: 8 }}>
                    <TextField
                      placeholder="New Shipping Method Name"
                      value={method.newName}
                      onChange={(value) => handleUpdatePaymentMethod(index, 'newName', value)}
                      disabled={method.oldName === ""}
                      error={errors[`newName${index}`]}
                      required
                    />
                  </Grid.Cell>
                </Grid>
              }
            </BlockStack>
          </div>

          {data.shippingMethods.length > 1 && (
            <div className='d-flex align-items-center h-full'>
              <Button variant="plain" tone="critical" onClick={() => handleDeletePaymentMethod(index)}>
                <Icon source={DeleteIcon} />
              </Button>
            </div>
          )}
        </InlineStack>
      ))}
      <Box padding="4">
        <Button onClick={handleAddPaymentMethod} icon={PlusIcon}>
          Add
        </Button>
      </Box>
    </BlockStack>
  );
};

export default ShippingMethodForm;

