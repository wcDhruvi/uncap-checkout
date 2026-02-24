import {
  BlockStack,
  Card,
  Layout,
  Page,
  Text,
  ResourceList,
  ResourceItem,
  Button,
  InlineStack,
  Icon,
} from "@shopify/polaris";
import {
  PaymentIcon,
  DeliveryIcon
} from '@shopify/polaris-icons';
import { useCallback } from "react";
import { useNavigate } from "react-router";

export const IndexPage = () => {

  let navigate = useNavigate();
  //List of customization Items
  const customizationItems = [
    {
      id: '1',
      title: 'Payment Customizations',
      description: 'Hide, modify or reorder your payment options at checkout',
      icon: PaymentIcon,
      url: '/payments'
    },
    {
      id: '2',
      title: 'Shipping Customizations',
      description: 'Add a message or hide your shipping methods',
      icon: DeliveryIcon,
      url: '/shipping'
    }
  ];

  const renderHelp = useCallback(() => {
    return [
      {
        label: "Technical Support", icon: <svg viewBox="0 0 496 496">
          <path fill="#9E4BE0" d="M296,342.1L205.8,288H104c-22.1,0-40-17.9-40-40V40c0-22.1,17.9-40,40-40h288c22.1,0,40,17.9,40,40v208  c0,22.1-17.9,40-40,40h-96V342.1z" />
          <path d="M456,112h-24v16h24c13.2,0,24,10.8,24,24v216H16V152c0-13.2,10.8-24,24-24h24v-16H40c-22.1,0-40,17.9-40,40v256  c0,22.1,17.9,40,40,40h104v32h-32v16h272v-16h-32v-32h104c22.1,0,40-17.9,40-40V152C496,129.9,478.1,112,456,112z M336,480H160v-32  h176V480z M456,432H40c-13.2,0-24-10.8-24-24v-24h464v24C480,421.2,469.2,432,456,432z" />
          <path d="M192,400h16v16h-16V400z" />
          <path d="M224,400h48v16h-48V400z" />
          <path d="M288,400h16v16h-16V400z" />
          <path fill="#FFFFFF" d="M152,224h40v-96h-16v-8c0-39.7,32.3-72,72-72s72,32.3,72,72v8h-16v96h16v8c0,4.4-3.6,8-8,8h-41.5  c-3.3-9.3-12.1-16-22.5-16c-13.2,0-24,10.8-24,24c0,13.2,10.8,24,24,24c10.4,0,19.2-6.7,22.5-16H312c13.2,0,24-10.8,24-24v-8h8  c22.1,0,40-17.9,40-40v-16c0-22.1-17.9-40-40-40h-8v-8c0-48.5-39.5-88-88-88s-88,39.5-88,88v8h-8c-22.1,0-40,17.9-40,40v16  C112,206.1,129.9,224,152,224z M248,256c-4.4,0-8-3.6-8-8s3.6-8,8-8s8,3.6,8,8S252.4,256,248,256z M368,168v16  c0,10.4-6.7,19.2-16,22.5V160h-16v48h-16v-64h24C357.2,144,368,154.8,368,168z M128,168c0-13.2,10.8-24,24-24h24v64h-16v-48h-16  v46.5c-9.3-3.3-16-12.1-16-22.5V168z" />
          <path d="M144,336h16v16h-16V336z" />
          <path d="M32,336h96v16H32V336z" />
          <path d="M32,304h128v16H32V304z" />
          <path d="M448,336h16v16h-16V336z" />
          <path d="M336,336h96v16h-96V336z" />
          <path d="M336,304h128v16H336V304z" />
        </svg>, subText: 'Do check out the help desk to get all your questions answered.', buttonText: 'Technical Support', link: '/support'
      },

    ];
  }, []);

  return (
    <Page>
      <Layout>
        <Layout.Section>
          <Card>
            <Text variant="headingMd" as="h6">
              Payment & Shipping Customizations
            </Text>
            <ResourceList
              resourceName={{ singular: 'customization', plural: 'customizations' }}
              items={customizationItems}
              renderItem={(item) => {
                return (
                  <ResourceItem id={item.id} media={<Icon source={item.icon} />} >
                    <InlineStack align='space-between' blockAlign="center">
                      <BlockStack>
                        <Text variation="bodyMd" as='strong'>
                          {item.title}
                        </Text>
                        <p>
                          {item.description}
                        </p>
                      </BlockStack>
                      <Button variant="primary" url={item.url}>
                        Manage
                      </Button>
                    </InlineStack>
                  </ResourceItem>
                );
              }}
            />
          </Card>
        </Layout.Section>
        {/* Recent Carts Section */}


        <Layout.Section>
          {
            renderHelp().map((x, i) => {
              return (
                <Card>
                  <BlockStack className="app_support_box style2">
                    <div className="asb_icon">
                      {x.icon}
                    </div>
                    <BlockStack gap={"400"}>
                      <Text variant="headingLg" as="h5">{x.label}</Text>
                      <Text >
                        <p>{x.subText}</p>
                      </Text>
                      <span>
                        <Button primary
                          onClick={() => navigate(`${x.link}`)}>
                          &nbsp;&nbsp;{x.buttonText}&nbsp;&nbsp;
                        </Button>
                      </span>
                    </BlockStack>
                  </BlockStack>
                </Card>
              );
            })
          }
        </Layout.Section>
      </Layout>
    </Page >
  );
};
