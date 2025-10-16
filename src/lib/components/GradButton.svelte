<script>
	import { GradientButton, Tooltip } from 'flowbite-svelte';
	import { UploadOutline } from 'flowbite-svelte-icons';
	import { blur } from 'svelte/transition';

	let { buttonText = 'nothing', toolTipText = 'XXX', functionCall } = $props(); //Update Custom Fields

	function getTest() {
		console.log('YUP...............................');
	}
</script>

<GradientButton color="blue" class="hover:cursor-pointer" size="lg" onclick={functionCall}>
	<UploadOutline class="me-2 h-5 w-5" />{buttonText}
</GradientButton>
<Tooltip transition={blur} transitionParams={{ delay: 2000 }}
	>{toolTipText}
	<!-- Invokes the Update custom fields API and returns 200 on success. -->
</Tooltip>
