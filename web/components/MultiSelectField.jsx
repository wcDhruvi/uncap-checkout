import React, { useState, useCallback } from "react";
import { InlineStack, Tag, Autocomplete, } from '@shopify/polaris';
import { PlusCircleIcon } from '@shopify/polaris-icons';

const MultiSelectField = ({
    id,
    options,
    selectedItems,
    onChange,
    label,
    placeholder,
    listTitle,
    addNew = false,
    loading = false,
    error,
    isOpen, // New prop for visibility
    onFieldClick, // New prop for handling field click
}) => {
    const [selected, setSelected] = useState(selectedItems || []);
    const [inputValue, setInputValue] = useState('');
    const [filteredOptions, setFilteredOptions] = useState(options);
    const [deselectedOptions, setDeselectedOptions] = useState(options);

    const updateText = useCallback(
        (value) => {
            setInputValue(value);

            if (value === '') {
                setFilteredOptions(deselectedOptions);
                return;
            }

            const filterRegex = new RegExp(value, 'i');
            const resultOptions = deselectedOptions.filter((option) =>
                option.label.match(filterRegex)
            );

            setFilteredOptions(resultOptions);
        },
        [deselectedOptions]
    );

    const handleSelectionChange = useCallback(
        (newSelectedItems) => {
            setSelected(newSelectedItems);
            onChange(newSelectedItems); // Pass the selected items back to the parent
        },
        [onChange]
    );

    const removeTag = useCallback(
        (tag) => () => {
            const updatedSelected = selected.filter((item) => item !== tag);
            setSelected(updatedSelected);
            onChange(updatedSelected);
        },
        [selected, onChange]
    );

    const handleAddNewOption = useCallback(() => {
        if (addNew && inputValue.trim() !== '') {
            const newOption = {
                label: inputValue,
                value: inputValue,
            };

            setDeselectedOptions((prevOptions) => {
                const isOptionExists = prevOptions.some((option) => option.value === newOption.value);
                return isOptionExists ? prevOptions : [...prevOptions, newOption];
            });

            setFilteredOptions(() => {
                return [...deselectedOptions, newOption];
            })

            const newSelected = [...selected, newOption.value];
            setSelected(newSelected);
            onChange(newSelected);

            setInputValue('');
        }
    }, [addNew, inputValue, filteredOptions, selected, deselectedOptions, onChange]);

    const renderSelectedTags = () => {
        return <InlineStack gap="300">{selected.map((itemValue) => {
            const selectedOption = options.find((option) => option.value === itemValue);
            const label = selectedOption ? selectedOption.label : itemValue;
            return (
                <Tag key={itemValue} onRemove={removeTag(itemValue)}>
                    {label}
                </Tag>
            );
        })}</InlineStack>;
    };

    const textField = (
        <Autocomplete.TextField
            onFocus={onFieldClick} // Handle the click to set the open state
            autoComplete="off"
            onChange={updateText}
            label={label}
            value={inputValue}
            placeholder={placeholder}
            verticalContent={selected.length > 0 && (
                <div>
                    {renderSelectedTags()}
                </div>
            )}
            error={error}
        />
    );

    return (
        <Autocomplete
            id={id}
            autoComplete="off"
            allowMultiple
            options={isOpen ? filteredOptions : []} // Display options only when isOpen is true
            selected={selected}
            textField={textField}
            onSelect={handleSelectionChange}
            listTitle={isOpen ? listTitle : ""}
            loading={loading}
            actionBefore={
                (addNew && isOpen) && {
                    accessibilityLabel: 'Add new',
                    badge: {
                        tone: 'new',
                        content: 'New!',
                    },
                    content: 'Add new',
                    ellipsis: true,
                    helpText: 'Click to add a new option',
                    icon: PlusCircleIcon,
                    onAction: handleAddNewOption,
                }
            }

        />
    );
};

export default MultiSelectField