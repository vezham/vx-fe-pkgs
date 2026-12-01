// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
"use client";

import {Autocomplete, EmptyState, Label, ListBox, SearchField, useFilter} from "@vezham/react-v3";
import type {AutocompleteProps} from "@vezham/react-v3";

export function AllowsEmptyCollection(props: Partial<Pick<AutocompleteProps<object>, "variant" | "isDisabled" | "isRequired" | "isInvalid" | "fullWidth">>) {
  const {contains} = useFilter({sensitivity: "base"});

  return (
    <Autocomplete
      {...props}
      allowsEmptyCollection
      className="w-[256px]"
      placeholder="Select one"
      selectionMode="single"
    >
      <Label>State</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value />
        <Autocomplete.ClearButton />
        <Autocomplete.Indicator />
      </Autocomplete.Trigger>
      <Autocomplete.Popover>
        <Autocomplete.Filter filter={contains}>
          <SearchField autoFocus aria-label="Search states" name="search" variant="secondary">
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="Search states..." />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          <ListBox renderEmptyState={() => <EmptyState>No results found</EmptyState>} />
        </Autocomplete.Filter>
      </Autocomplete.Popover>
    </Autocomplete>
  );
}
