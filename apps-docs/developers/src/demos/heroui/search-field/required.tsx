// vx-bot/INFO: Adapted HeroUI demo (Apache-2.0); see README.md and LICENSE.
import {Description, Label, SearchField} from "@vezham/react-v3";
import type {SearchFieldProps} from "@vezham/react-v3";

export function Required(props: Partial<Pick<SearchFieldProps, "variant" | "isDisabled" | "isInvalid">>) {
  return (
    <div className="flex flex-col gap-4">
      <SearchField {...props} isRequired name="search">
        <Label>Search</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input className="w-[280px]" placeholder="Search..." />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>
      <SearchField {...props} isRequired name="search-query">
        <Label>Search query</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input className="w-[280px]" placeholder="Enter search query..." />
          <SearchField.ClearButton />
        </SearchField.Group>
        <Description>Minimum 3 characters required</Description>
      </SearchField>
    </div>
  );
}
