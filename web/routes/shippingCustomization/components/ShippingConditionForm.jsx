import React, { useState, useCallback, useEffect, useContext } from "react";
import { BlockStack, RadioButton, InlineStack, Divider, Modal, Box, Button, InlineError, Text, Icon, ActionList, Card, Select, Spinner, TextField, ButtonGroup, ResourceList, ResourceItem, Thumbnail } from '@shopify/polaris';
import { DeleteIcon, PlusIcon, ChevronRightIcon, ProductIcon, CartIcon, DeliveryIcon, PersonIcon } from '@shopify/polaris-icons';
import { ShopContext } from "../../../providers";
import { useGadget } from "@gadgetinc/react-shopify-app-bridge";
import { api } from "../../../api";
import countryList from "../../../utilities/country.json"
import MultiSelectField from "../../../components/MultiSelectField";

const ShippingConditionForm = ({ data, setData, errors }) => {
  const { shop, setToastContent } = useContext(ShopContext);
  const { appBridge } = useGadget();

  const countryOption = countryList.country.map((country) => ({
    label: country.name,
    value: country.value
  }));

  // state for select condition modal visibility
  const [isModalVisiable, setIsModalVisiable] = useState(false);
  const [typeData, setTypeData] = useState({});
  const [isFetchingTypeData, setIsFetchingTypeData] = useState(false)
  // Track open field index for select
  const [openSelectFieldIndex, setOpenSelectFieldIndex] = useState(null);

  //toggle the select condition modal visibility
  const toggleModalVisibility = useCallback(() => setIsModalVisiable(!isModalVisiable), [isModalVisiable]);

  //toggle/update the condition type
  const toggleConditionType = useCallback((newValue) => {
    setData(prevData => ({
      ...prevData,
      conditionType: newValue
    }));
  }, []);

  //update the any condition field
  const handleUpdateConditions = (index, key, value) => {
    const updatedConditions = [...data.conditions];
    updatedConditions[index][key] = value;

    setData(prevData => ({
      ...prevData,
      conditions: updatedConditions,
    }));
  };

  //remove the condition
  const handleDeleteCondition = (index) => {
    // Delete a specific condition
    const updatedConditions = data.conditions.filter((_, i) => i !== index);

    setData(prevData => ({
      ...prevData,
      conditions: updatedConditions,
    }));
  };

  //remove all conditions
  const removeAllCondition = () => {
    setData(prevData => ({
      ...prevData,
      conditions: [],
    }));
  };

  // Show condition title with icon
  const TitleDiv = ({ title, icon }) => {
    return (
      <Box background="bg-surface-tertiary" paddingBlockStart="400" paddingBlockEnd="400" paddingInlineStart="400" paddingInlineEnd="400">
        <InlineStack gap="200" >
          <Text variant="headingSm" >
            <Icon source={icon} color="subdued" />
          </Text>
          <Text variant="headingSm" fontWeight='semibold'>{title}</Text>
        </InlineStack>
      </Box>
    );
  };

  //show the condition list in modal
  const ShowConditionLists = ({ items }) => {
    return (
      <ActionList
        items={items.map((item) => ({
          content: <Text variant="bodyMd">{item.label}</Text>,
          suffix: <Icon source={ChevronRightIcon} />,
          onAction: () => {
            const newData = { type: item.id, condition: item.isNumber ? '3' : '1', values: item.isNumber ? "" : [] }
            setData(prevData => ({
              ...prevData,
              conditions: [...prevData.conditions, item.isProduct ? { ...newData, subCondition: "1" } : newData]
            }));
            toggleModalVisibility();
          },
        }))}
      />
    );
  };

  // condition list with unqiue id
  const conditionList = {
    cartItem: [
      { label: 'Product', id: "1", isProduct: true },
      { label: 'Product vendor', id: "2" },
      { label: 'Product type', id: "3" },
    ],
    cartDetail: [
      { label: 'Total Amount', id: "4", isNumber: true },
      { label: 'Subtotal Amount', id: "5", isNumber: true },
      { label: 'Total Weight', id: "6", isNumber: true },
    ],
    address: [
      { label: 'Country', id: "7" },
      { label: 'Province Code / State Code', id: "8" },
      { label: 'Zip Code / Postal Code', id: "9" },
      { label: 'City / Area', id: "10" },
    ],
    customer: [
      { label: 'Customer tags', id: "11" },
      { label: 'Total Spend', id: "12", isNumber: true },
      { label: 'Company', id: "13" },
    ]
  };

  //condition option based on their type
  const conditionTypeOptions = {
    product: [
      { label: 'Is', value: '1' },
      { label: "Is Not", value: '2' },
    ],
    number: [
      { label: 'greater than', value: '3' },
      { label: 'greater than equal', value: '4' },
      { label: 'lower', value: '5' },
      { label: 'lower than equal', value: '6' },
    ]
  };


  useEffect(() => {
    setIsFetchingTypeData(true)
    const getTypes = async () => {
      const response = await api.getTypes({ shopId: shop.id });
      setIsFetchingTypeData(false)
      if (response) setTypeData(response);
    };
    getTypes();
  }, []);

  //when click on product select field, fetch this products
  const onSelectProduct = async (selectionIds, index) => {
    try {
      const selected = await appBridge.resourcePicker({
        type: "product",
        multiple: true,
        filter: { variants: false, archived: false, draft: false, hidden: false },
        selectionIds: selectionIds || [],
      });

      if (selected && selected.selection) {
        let product = selected.selection.map((x) => ({ id: x.id, title: x.title, imageUrl: x?.images[0]?.originalSrc }));
        if (product) {
          const updatedConditions = [...data.conditions];
          updatedConditions[index]['values'] = product;

          setData(prevData => ({
            ...prevData,
            conditions: updatedConditions,
          }));
        }
      }
    } catch (error) {
      setToastContent({ content: "Error selecting products", error: true, active: true });
      console.error("Product selection error:", error);
    }
  };

  // when select the PRODUCT condition then render this component
  const ProductCondtitonField = ({ condition, index, error }) => {
    const [isProductModalShow, setIsShowProductModal] = useState(false);

    const toggleProductModalVisibility = useCallback(() => setIsShowProductModal(!isProductModalShow), [isProductModalShow]);

    const removeProduct = (id) => {
      const updatedConditions = [...data.conditions];
      const selectedProducts = [...data.conditions[index].values];
      const updatedProducts = selectedProducts.filter((i) => i.id != id);
      updatedConditions[index]['values'] = updatedProducts;
      setData(prevData => ({
        ...prevData,
        conditions: updatedConditions,
      }));
      setIsShowProductModal(true);
    };

    return (
      <>
        {condition.values.length === 0 ? <Button onClick={() => onSelectProduct(condition.values, index)} fullWidth size={'large'} >
          Select Product
        </Button> : <ButtonGroup variant="segmented" fullWidth>
          <Button onClick={toggleProductModalVisibility} size={'large'}>
            {condition.values.length} selected
          </Button>
          <Button onClick={() => onSelectProduct(condition.values, index)} size={'large'}>Update</Button>
        </ButtonGroup>}
        {error && <InlineError message={error} fieldID="myFieldID" />}
        <Modal
          open={isProductModalShow}
          onClose={toggleProductModalVisibility}
          title={`${condition.values.length} Selected Product`}
          primaryAction={{
            content: 'Done',
            onAction: toggleProductModalVisibility,
          }}
          secondaryActions={[
            {
              content: 'Update Selection',
              onAction: () => {
                toggleProductModalVisibility();
                onSelectProduct(condition.values, index);
              },
            },
          ]}
        >
          <ResourceList
            resourceName={{ singular: 'customer', plural: 'customers' }}
            items={condition.values}
            renderItem={(item) => {
              const { id, imageUrl, title } = item;
              const media = <Thumbnail source={imageUrl} size="small" alt={title} />;
              return (
                <ResourceItem id={id} media={media} verticalAlignment="center">
                  <InlineStack align="space-between">
                    <Text variant="bodyMd" fontWeight="medium" as="h3">
                      {title}
                    </Text>
                    <Button
                      variant="plain"
                      tone="critical"
                      onClick={() => removeProduct(id)}
                    >
                      <Icon source={DeleteIcon} />
                    </Button>
                  </InlineStack>
                </ResourceItem >
              );
            }}
          />
        </Modal >
      </>
    );
  };

  // Toggle open/close of the selected field
  const handleFieldClick = (index) => {
    setOpenSelectFieldIndex(index);
  };

  // condition field based on their index
  const getField = (condition, index) => {
    switch (condition.type) {
      case '1': //product
        return (
          <ProductCondtitonField condition={condition} index={index} error={errors[`conditionValue${index}`]} />
        );
      case '2': //product vendor
        return (
          <MultiSelectField
            onFieldClick={() => handleFieldClick(index)}
            isOpen={openSelectFieldIndex === index}
            id={index}
            options={typeData?.vendors?.map((value) => ({ label: value, value: value })) || []}
            selectedItems={condition.values || []}
            onChange={(newSelectedItems) => handleUpdateConditions(index, "values", newSelectedItems)}
            placeholder="Search and select product vendors"
            listTitle="Suggested Vendors"
            addNew={true}
            error={errors[`conditionValue${index}`]}
          />
        );
      case '3': //Product type
        return (
          <MultiSelectField
            onFieldClick={() => handleFieldClick(index)}
            isOpen={openSelectFieldIndex === index}
            id={index}
            options={typeData?.productTypes?.map((value) => ({ label: value, value: value })) || []}
            selectedItems={condition.values || []}
            onChange={(newSelectedItems) => handleUpdateConditions(index, "values", newSelectedItems)}
            placeholder="Search and select product type"
            listTitle="Suggested Product Type"
            addNew={true}
            error={errors[`conditionValue${index}`]}
          />
        );
      case '4': //Total Amount
        return (
          <TextField
            type='number'
            min={0}
            placeholder={`Enter total amount`}
            value={condition.values}
            onChange={(value) => handleUpdateConditions(index, "values", value)}
            error={errors[`conditionValue${index}`]}
          />
        );
      case '5': //Subtotal Amount
        return (
          <TextField
            type='number'
            min={0}
            placeholder={`Enter subtotal`}
            value={condition.values}
            onChange={(value) => handleUpdateConditions(index, "values", value)}
            error={errors[`conditionValue${index}`]}
          />
        );
      case '6': //Total Weight
        return (
          <TextField
            type='number'
            min={0}
            placeholder={`Enter total weight`}
            value={condition.values}
            onChange={(value) => handleUpdateConditions(index, "values", value)}
            error={errors[`conditionValue${index}`]}
          />
        );
      case '7': //Country
        return (
          <MultiSelectField
            onFieldClick={() => handleFieldClick(index)}
            isOpen={openSelectFieldIndex === index}
            id={index}
            options={countryOption}
            selectedItems={condition.values || []}
            onChange={(newSelectedItems) => handleUpdateConditions(index, "values", newSelectedItems)}
            placeholder="Select Country"
            listTitle="Suggested Country"
            error={errors[`conditionValue${index}`]}
          />
        );
      case '8': //State Code
        return (
          <MultiSelectField
            onFieldClick={() => handleFieldClick(index)}
            isOpen={openSelectFieldIndex === index}
            id={index}
            options={condition?.values?.map((value) => ({ label: value, value: value })) || []}
            selectedItems={condition.values || []}
            onChange={(newSelectedItems) => handleUpdateConditions(index, "values", newSelectedItems)}
            placeholder="Enter province/state code"
            addNew={true}
            error={errors[`conditionValue${index}`]}
          />
        );
      case '9': //Postal Code
        return (
          <MultiSelectField
            onFieldClick={() => handleFieldClick(index)}
            isOpen={openSelectFieldIndex === index}
            id={index}
            options={condition?.values?.map((value) => ({ label: value, value: value })) || []}
            selectedItems={condition.values || []}
            onChange={(newSelectedItems) => handleUpdateConditions(index, "values", newSelectedItems)}
            placeholder="Enter zip/postal"
            addNew={true}
            error={errors[`conditionValue${index}`]}
          />
        );
      case '10': //City
        return (
          <MultiSelectField
            onFieldClick={() => handleFieldClick(index)}
            isOpen={openSelectFieldIndex === index}
            id={index}
            options={condition?.values?.map((value) => ({ label: value, value: value })) || []}
            selectedItems={condition.values || []}
            onChange={(newSelectedItems) => handleUpdateConditions(index, "values", newSelectedItems)}
            placeholder="Enter city/area"
            addNew={true}
            error={errors[`conditionValue${index}`]}
          />
        );
      case '11': //Customer tags
        return (
          <MultiSelectField
            onFieldClick={() => handleFieldClick(index)}
            isOpen={openSelectFieldIndex === index}
            id={index}
            options={typeData.customerTags.map((value) => ({ label: value, value: value }))}
            selectedItems={condition.values || []}
            onChange={(newSelectedItems) => handleUpdateConditions(index, "values", newSelectedItems)}
            placeholder="Search and select Customer Tags"
            listTitle="Suggested Customer Tags"
            addNew={true}
            error={errors[`conditionValue${index}`]}
          />
        );
      case '12': //Total Spend
        return (
          <TextField
            type='number'
            placeholder={`Enter total spend `}
            value={condition.values}
            onChange={(value) => handleUpdateConditions(index, "values", value)}
            error={errors[`conditionValue${index}`]}
          />
        );
      case '13': //Company
        return (
          <MultiSelectField
            onFieldClick={() => handleFieldClick(index)}
            isOpen={openSelectFieldIndex === index}
            id={index}
            options={typeData?.companies?.map((value) => ({ label: value.name, value: value.name })) || []}
            selectedItems={condition.values || []}
            onChange={(newSelectedItems) => handleUpdateConditions(index, "values", newSelectedItems)}
            placeholder="Search and select Companies"
            listTitle="Suggested Companies"
            addNew={true}
            error={errors[`conditionValue${index}`]}
          />
        );
      default:
        return (
          <TextField
            placeholder={`Enter value #${index}`}
            value={condition.values}
            onChange={(value) => handleUpdateConditions(index, "values", value)}
            error={errors[`conditionValue${index}`]}
          />
        );
    }
  };

  return (
    <BlockStack gap="300">
      {isFetchingTypeData ? <div className="d-flex justify-content-center">
        <Spinner size="small" />
      </div> : <>
        {/* radio buttons */}
        <InlineStack gap='500'>
          <RadioButton
            label="All rules pass"
            checked={data.conditionType === 'AND'}
            name="conditionType"
            onChange={() => toggleConditionType('AND')}
          />
          <RadioButton
            label="Any rule passes"
            checked={data.conditionType === 'OR'}
            name="conditionType"
            onChange={() => toggleConditionType('OR')}
          />
        </InlineStack>
        <Divider />

        {/* show condition form */}
        {
          data.conditions.length !== 0 && <Card roundedAbove="sm" padding="0">
            {data.conditions.map((condition, index) => {
              let filterCondition = null;
              for (const categoryKey in conditionList) {
                // Find the matching item by id within the current category
                filterCondition = conditionList[categoryKey].find(item => item.id === condition.type);
                if (filterCondition) break;  // Break as soon as we find the match
              }

              return filterCondition ? (
                <Box key={index}    >
                  <Box paddingBlockStart="400" paddingBlockEnd="400" paddingInlineStart="400" paddingInlineEnd="400">
                    <InlineStack gap='300' align='space-between'>
                      <Text variant="bodyLg" fontWeight="medium">{filterCondition.label}</Text>
                      <Button
                        variant="plain"
                        tone="critical"
                        onClick={() => handleDeleteCondition(index)}
                      >
                        <Icon source={DeleteIcon} />
                      </Button>
                    </InlineStack>
                  </Box>
                  <Box background="bg-surface-tertiary" paddingBlockStart="400" paddingBlockEnd="400" paddingInlineStart="400" paddingInlineEnd="400">
                    <BlockStack gap="300">
                      <InlineStack gap='300'>
                        <Select
                          options={filterCondition.isNumber ? conditionTypeOptions.number : conditionTypeOptions.product}
                          value={condition.condition}
                          onChange={(value) => handleUpdateConditions(index, 'condition', value)}
                        />
                        <div className="flex-grow-1">
                          {getField(condition, index)}
                        </div>
                      </InlineStack>
                      {filterCondition.isProduct && <InlineStack gap='500' blockAlign="center">
                        <Text alignment='end' variant='bodyMd'>Apply When :</Text>
                        <RadioButton
                          label="Any single line item"
                          checked={condition.subCondition === '1'}
                          name="subCondition"
                          onChange={() => handleUpdateConditions(index, 'subCondition', "1")}
                        />
                        <RadioButton
                          label="All line items"
                          checked={condition.subCondition === '2'}
                          name="subCondition"
                          onChange={() => handleUpdateConditions(index, 'subCondition', "2")}
                        />
                      </InlineStack>
                      }
                    </BlockStack>
                  </Box>
                </Box>
              ) : null;
            })}
          </Card>
        }

        <Box padding="4">
          <InlineStack align={'space-between'}>
            <Button icon={PlusIcon} onClick={toggleModalVisibility}>
              Add Condition
            </Button>
            {data.conditions.length !== 0 && <Button variant='plain' onClick={removeAllCondition} tone="critical">
              Remove All Condition
            </Button>}
          </InlineStack>
        </Box>

        {/* codition modal */}
        <Modal
          open={isModalVisiable}
          onClose={toggleModalVisibility}
          title="Select Condition"
        >
          <TitleDiv title='Cart Has Any Items' icon={ProductIcon} />
          <ShowConditionLists items={conditionList.cartItem} />
          <TitleDiv title='Cart Details' icon={CartIcon} />
          <ShowConditionLists items={conditionList.cartDetail} />
          <TitleDiv title='Addresses' icon={DeliveryIcon} />
          <ShowConditionLists items={conditionList.address} />
          <TitleDiv title='Customer' icon={PersonIcon} />
          <ShowConditionLists items={conditionList.customer} />
        </Modal>
      </>
      }
    </BlockStack >
  );
};

export default ShippingConditionForm;

