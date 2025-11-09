import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import { CheckIcon, ChevronDownIcon } from "lucide-react";
import { useState } from "react";

const people = [
  { id: 1, name: "Durward Reynolds" },
  { id: 2, name: "Kenton Towne" },
  { id: 3, name: "Therese Wunsch" },
  { id: 4, name: "Benedict Kessler" },
  { id: 5, name: "Katelyn Rohan" },
];

function ListboxComponent({ ariaLabel, onChange, onBlur, value, errors }) {
  return (
    <Listbox value={value} onChange={onChange}>
      <ListboxButton
        className={`${errors.condition && "is-invalid"} listbox-button relative`}
        aria-label={ariaLabel}
      >
        {value?.name}
        <ChevronDownIcon className="absolute top-1/2 right-2 -translate-y-1/2" />
      </ListboxButton>
      <ListboxOptions anchor="bottom" className={"listbox-options"}>
        {people.map((person) => (
          <ListboxOption
            key={person.id}
            value={person}
            className="listbox-option group transition-colors data-focus:bg-slate-200"
          >
            <CheckIcon className="invisible mr-2 inline-block size-4 group-data-selected:visible" />
            {person.name}
          </ListboxOption>
        ))}
      </ListboxOptions>
    </Listbox>
  );
}

export default ListboxComponent;
