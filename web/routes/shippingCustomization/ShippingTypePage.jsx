
import { useParams } from "react-router"
import React, { useState, useEffect, useContext } from "react";
import { api } from "../../api";
import { useNavigate } from "react-router";
import { useAction } from "@gadgetinc/react";
import { ShopContext } from "../../providers";
import { Page, Form, Layout } from "@shopify/polaris";
import RenameShipping from "./RenameShipping";
import HideShipping from "./HideShipping";
import ReOrderShipping from "./ReOrderShipping";

const ShippingTypePage = () => {

    const navigate = useNavigate();
    const { setToastContent } = useContext(ShopContext);

    const [{ fetching: isCreating }, createShippingCustomizations] = useAction(api.shippingCustomizations.create);
    const [{ fetching: isUpdateing }, updateShippingCustomizations] = useAction(api.shippingCustomizations.update);


    let { type, id } = useParams()

    const isNewShippingCustomization = id === "new"

    const [errors, setErrors] = useState({}); // For tracking error message
    const [data, setData] = useState({
        title: "",
        status: true,
        shippingMethods: [{ type: "1", oldName: "", newName: "" }],
        conditionType: "AND",
        conditions: [],
        functionType: type
    });

    const fetchShippingCustomizationsRecord = async () => {
        const shippingCustomizationsRecord = await api.shippingCustomizations.findOne(id, {
            select: {
                id: true,
                functionType: true,
                shippingId: true,
                status: true,
                conditionType: true,
                conditions: true,
                shippingMethods: true,
                title: true
            }
        });

        console.log('shippingCustomizationsRecord',shippingCustomizationsRecord)

        setData(shippingCustomizationsRecord)
    }

    useEffect(() => {
        if (!isNewShippingCustomization) {
            fetchShippingCustomizationsRecord()
        }
    }, [id, type])

    // Validation Function
    const onValidate = (isValidateOnlyShippingMethods) => {
        const validationErrors = {}; // Object to store error messages
        if (isValidateOnlyShippingMethods) {
            data.shippingMethods.forEach((method, index) => {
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

            data.shippingMethods.forEach((method, index) => {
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
            shippingMethods: data.shippingMethods,
            conditionType: data.conditionType,
            conditions: data.conditions,
            functionType: type
        };

        const response = await isNewShippingCustomization ? createShippingCustomizations(payload) : updateShippingCustomizations({ ...payload, id: id, shippingId: data.shippingId });
        if (response) {
            if (response.error) {
                setToastContent({ message: response.error, error: true, active: true });
            }
            else {
                setToastContent({ message: `Shipping Customization ${isNewShippingCustomization ? 'Created' : 'Updated'}!`, active: true });
                navigate('/shipping')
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

            // Clear shipping method errors if both oldName and newName are not empty
            data.shippingMethods.forEach((method, index) => {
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
                title={<span className="capitalize">{type} shipping methods</span>}
                backAction={{ onAction: () => navigate("/shipping") }}
                primaryAction={{ content: "Save", onAction: onSave, loading: isCreating || isUpdateing }}
            >
                <Layout>
                    {type === 'rename' && <RenameShipping data={data} setData={setData} errors={errors} onValidate={onValidate} />}
                    {type === 'hide' && <HideShipping data={data} setData={setData} errors={errors} onValidate={onValidate} />}
                    {type === 'reorder' && <ReOrderShipping data={data} setData={setData} errors={errors} onValidate={onValidate} />}
                </Layout>
            </Page>
        </Form>
    )
}

export default ShippingTypePage