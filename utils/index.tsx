import tw from "twrnc";

export function cn(...classes: (string | false | null | undefined)[]) {
    return tw`${classes.filter(Boolean).join(" ")}`;
}

export const utils = {
}