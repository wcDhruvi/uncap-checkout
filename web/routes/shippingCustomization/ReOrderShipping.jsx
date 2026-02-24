import React from "react";
import { Layout, Card, TextField, Text, Select, BlockStack, Grid } from "@shopify/polaris";
import ShippingMethodForm from './components/ShippingMethodForm';
import ShippingConditionForm from './components/ShippingConditionForm';


const ReOrderShippingPage = ({ data, setData, errors, onValidate }) => {

    const statusOptions = [
        { label: 'Active', value: true },
        { label: 'Draft', value: false },
    ];

    const handleTitleChange = (value) => {
        setData((prev) => ({
            ...prev,
            title: value,
        }));
    };

    const toggleStatus = (value) => {
        setData((prev) => ({
            ...prev,
            status: value !== "false",
        }));
    };


    return (
        <>
            <Layout.Section>
                <Grid columns={{ sm: 3 }}>
                    <Grid.Cell columnSpan={{ xs: 6, sm: 4, md: 4, lg: 8, xl: 8 }}>
                        <Card>
                            <BlockStack gap="300">
                                <Text variant="headingSm" as="h3" fontWeight="bold">
                                    Action Title
                                </Text>
                                <TextField
                                    name="title"
                                    value={data.title}
                                    placeholder="Example: Reorder shipping methods action"
                                    onChange={handleTitleChange}
                                    helpText={<span>Optional. Use for internal reference. Only you can see it.</span>}
                                    error={errors.title} // Show error message for title
                                />
                            </BlockStack>
                        </Card>
                    </Grid.Cell>
                    <Grid.Cell columnSpan={{ xs: 6, sm: 2, md: 2, lg: 4, xl: 4 }}>
                        <Card>
                            <BlockStack gap="300">
                                <Text variant="headingSm" as="h3" fontWeight="bold">
                                    Status
                                </Text>
                                <Select
                                    options={statusOptions}
                                    onChange={toggleStatus}
                                    value={data.status}
                                />
                            </BlockStack>
                        </Card>
                    </Grid.Cell>
                </Grid>
            </Layout.Section>
            <Layout.Section>
                <Card>
                    <BlockStack gap="300">
                        <Text variant="headingSm" as="h3" fontWeight="bold">
                            Reorder shipping methods as below:
                        </Text>
                        <div>
                            <ShippingMethodForm
                                data={data}
                                setData={setData}
                                errors={errors}
                                onValidate={onValidate}
                            />
                        </div>
                    </BlockStack>
                </Card>
            </Layout.Section>
            <Layout.Section>
                <Card>
                    <BlockStack gap="300">
                        <Text variant="headingSm" as="h3" fontWeight="bold">
                            Conditions
                        </Text>
                        <Text variant="bodyMd" as="h6" fontWeight="medium">
                            Reorder the selected shipping methods when...
                        </Text>
                        <div>
                            <ShippingConditionForm
                                data={data}
                                setData={setData}
                                errors={errors} />
                        </div>
                    </BlockStack>
                </Card>
            </Layout.Section>
        </>
    );
};

export default ReOrderShippingPage;
