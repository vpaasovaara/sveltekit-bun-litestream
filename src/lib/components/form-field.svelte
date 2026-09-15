<script lang="ts">
import { Input } from "#lib/components/ui/input/index.js";

type Props = {
	id?: string;
	label: string;
	placeholder?: string;
	type?: "number" | "text";
	value?: number | string;
};

let {
	id,
	label,
	placeholder,
	type = "text",
	value = $bindable(),
}: Props = $props();
</script>

<label class="grid gap-1 text-sm" for={id}>
    {label}
    <Input {id} {placeholder} {type} bind:value />
</label>
