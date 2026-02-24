
import React from "react";
import { Page, Card, Layout, BlockStack, Text, Button, Thumbnail, InlineStack } from "@shopify/polaris"
import { ReceiptDollarIcon } from "@shopify/polaris-icons";
import { useNavigate } from "react-router";

const Settings = () => {
    let navigate = useNavigate()

    const menuList = [
        {
            title: 'Plan and Price',
            text: `Plan and pricing details, along with a comprehensive list of features.`,
            link: "plan-price",
            icon: ReceiptDollarIcon
        }
    ];

    return (
        <Page title={"Settings"}>
            <Layout>
                <Layout.Section>
                    <Card padding={"400"}>
                        {
                            menuList.map((x, i) => {
                                return (
                                    <div onClick={() => navigate(`/settings/${x.link}`)} className={"pointer"}>
                                        {/*<InlineStack gap={"200"} wrap={false} >*/}
                                        <InlineStack gap='300'>
                                            <Thumbnail
                                                source={x.icon}
                                                alt="Icon"
                                                size={"small"}
                                            />
                                            <BlockStack align={"start"}>
                                                <div>
                                                    <Button variant={"plain"} removeUnderline>
                                                        <Text as="h2" variant="headingSm">{x.title}</Text>
                                                    </Button>
                                                </div>
                                                <Text as={"p"} alignment={"start"}>{x.text}</Text>
                                            </BlockStack>
                                        </InlineStack>
                                    </div>
                                )
                            })
                        }
                    </Card>
                </Layout.Section>
            </Layout>
        </Page>
    )
}
export default Settings