
import { useParams } from "react-router";
import React, { useState, useEffect, useContext } from "react";
import RenamePayment from './RenamePayment';
import { api } from "../../api";
import { useNavigate } from "react-router";
import { useAction } from "@gadgetinc/react";
import { ShopContext } from "../../providers";
import { Page, Form, Layout, Banner, List } from "@shopify/polaris";
import HidePayment from "./HidePayment";
import ReOrderPayment from "./ReOrderPayment";

const PaymentTypePage = () => {

  const navigate = useNavigate();
  const { setToastContent } = useContext(ShopContext);
  const [{ fetching: isCreating }, createPaymentCustomizations] = useAction(api.paymentCustomizations.create);
  const [{ fetching: isUpdateing }, updatePaymentCustomizations] = useAction(api.paymentCustomizations.update);


  let { type, id } = useParams();

  const isNewPaymentCustomization = id === "new";
  const [errors, setErrors] = useState({}); // For tracking error message
  const [data, setData] = useState({
    title: "",
    status: true,
    paymentMethods: [{ type: "1", oldName: "", newName: "" }],
    conditionType: "AND",
    conditions: [],
    functionType: type,
    paymentId: ""
  });

  const fetchpaymentCustomizationsRecord = async () => {
    const paymentCustomizationsRecord = await api.paymentCustomizations.findOne(id, {
      select: {
        id: true,
        functionType: true,
        paymentId: true,
        status: true,
        conditionType: true,
        conditions: true,
        paymentMethods: true,
        title: true
      }
    });

    setData(paymentCustomizationsRecord);
  };



  useEffect(() => {
    if (!isNewPaymentCustomization) {
      fetchpaymentCustomizationsRecord();
    }
  }, [id, type]);

  // Validation Function
  const onValidate = (isValidateOnlyPaymentMethods) => {
    const validationErrors = {}; // Object to store error messages
    if (isValidateOnlyPaymentMethods) {
      data.paymentMethods.forEach((method, index) => {
        if (!method.oldName) {
          validationErrors[`oldName${index}`] = "This is required.";
        }
        if (data.functionType === "rename" && !method.newName) {
          validationErrors[`newName${index}`] = "This is required.";
        }
      });

      // Set errors state if validation fails
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return false; // Prevent form submission
      }

      // Clear errors if validation passes
      setErrors({});
      return true; // Allow form submission
    } else {
      // Check if title is empty
      if (!data.title) {
        validationErrors.title = "Title is required.";
      }

      data.paymentMethods.forEach((method, index) => {
        if (!method.oldName) {
          validationErrors[`oldName${index}`] = "This is required.";
        }
        if (data.functionType === "rename" && !method.newName) {
          validationErrors[`newName${index}`] = "This is required.";
        }
      });

      // Check if conditions are defined and valid
      data.conditions.forEach((condition, index) => {
        if (!condition.values || (Array.isArray(condition.values) && condition.values.length === 0)) {
          validationErrors[`conditionValue${index}`] = "This is required.";
        }
      });

      // Set errors state if validation fails
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return false; // Prevent form submission
      }

      // Clear errors if validation passes
      setErrors({});
      return true; // Allow form submission
    }
  };

  const onSave = async () => {
    // Trigger validation before submitting
    const isValid = onValidate();
    if (!isValid) {
      return; // If validation fails, prevent form submission
    }
    const payload = {
      title: data.title,
      status: data.status,
      paymentMethods: data.paymentMethods,
      conditionType: data.conditionType,
      conditions: data.conditions,
      functionType: type
    };

    const response = await isNewPaymentCustomization ? createPaymentCustomizations(payload) : updatePaymentCustomizations({ ...payload, id: id, paymentId: data.paymentId });
    if (response) {
      if (response.error) {
        setToastContent({ message: response.error, error: true, active: true });
      }
      else {
        setToastContent({ message: `Payment Customization ${isNewPaymentCustomization ? 'Created' : 'Updated'}!`, active: true });
        navigate('/payments')
      }
    }
  };

  useEffect(() => {
    // Clear errors for fields when their respective data is valid (non-empty)
    setErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors }; // Create a copy of previous errors

      // Clear title error if title is not empty
      if (data.title) {
        delete updatedErrors.title;
      }

      // Clear payment method errors if both oldName and newName are not empty
      data.paymentMethods.forEach((method, index) => {
        if (method.oldName) {
          delete updatedErrors[`oldName${index}`];
        }
        if (method.newName) {
          delete updatedErrors[`newName${index}`];
        }
      });

      data.conditions.forEach((condition, index) => {
        if (condition.values || (Array.isArray(condition.values) && condition.values.length > 0)) {
          delete updatedErrors[`conditionValue${index}`];
        }
      });

      return updatedErrors;
    });
  }, [data]);

  return (
    <Form onSubmit={onSave}>
      <Page
        title={<span className="capitalize">{type} payment methods</span>}
        backAction={{ onAction: () => navigate("/payments") }}
        primaryAction={{ content: "Save", onAction: onSave, loading: isCreating || isUpdateing }}
      >
        <Layout>
          <Layout.Section>
            <Banner title="Limitations" tone="warning">
              <List>
                <List.Item>
                  Payment methods that only have logo can't be changed.
                </List.Item>
                <List.Item>
                  PayPal, Amazon Pay, Shop Pay can't be changed.
                </List.Item>
                <List.Item>
                  For US/Canada based store, Credit card (Shopify Payments) options can't be changed, unless you are on Shopify Plus. This limitation comes from Shopify
                </List.Item>
              </List>
            </Banner>
          </Layout.Section>

          {type === 'rename' && <RenamePayment data={data} setData={setData} errors={errors} onValidate={onValidate} />}
          {type === 'hide' && <HidePayment data={data} setData={setData} errors={errors} onValidate={onValidate} />}
          {type === 'reorder' && <ReOrderPayment data={data} setData={setData} errors={errors} onValidate={onValidate} />}
        </Layout>
      </Page>
    </Form>
  );
};

export default PaymentTypePage;