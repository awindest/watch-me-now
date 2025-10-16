<!-- src/routes/+page.svelte -->
<script lang="ts">
	import { Badge, Dropzone, GradientButton, Indicator, Tooltip } from 'flowbite-svelte';
	import {
		ApiKeyOutline,
		BadgeCheckOutline,
		UploadOutline,
		DatabaseOutline
	} from 'flowbite-svelte-icons';
	import { blur, slide } from 'svelte/transition';
	import Papa from 'papaparse';
	import GradButton from '$components/GradButton.svelte';
	import RepositoryIdModal from '$components/RepositoryIdModal.svelte';

	let key = $state('');

	let showModal = $state(false);
	let repository_id = $state('None');
	let isRepositoryIdSet = $state(false);

	let filesInDropzone: FileList | null = $state(null);

	let isAuthorized = $state(false);
	let indicatorColor = $derived.by(() => {
		let color = 'red';
		color = isAuthorized ? 'green' : 'red';
		return color;
	});

	let repositoryIndicatorColor = $derived.by(() => {
		let color = 'red';
		color = isRepositoryIdSet ? 'green' : 'red';
		return color;
	});

	let csvData: string[] = $state([]);
	let textContent: string = $state('');

	async function getAPIKey() {
		/* runs a bash script to obtain an API key */
		const response = await fetch('/api/get-api-key', {
			method: 'POST'
		});
		const data = await response.json();
		if (data.success) {
			//alert('Script executed successfully: ' + data.output);
			// get the API key as it is the last element after a blank line ('\n\n') !! this may change in the future !!
			key = data.output.split('\n\n')[1];
			// console.log('Key: ', key)
		} else {
			alert('Script failed: ' + data.error);
		}
	}

	async function getAuthorization() {
		if (key === '') {
			return;
		}
		const response = await fetch('/api/get-authorization', {
			method: 'POST',
			apikey: key
		});
		const data = await response.json();
		if (data.success) {
			alert('Script executed successfully: ' + data.output);
			// get the API key as it is the last element after a blank line ('\n\n') !! this may change in the future !!
			// console.log('Key: ', key)
		} else {
			alert('Script failed: ' + data.error);
		}
	}
	function handleOnChange(event: Event) {
		console.log('handleOnChange fired.');
		const target = event.target as HTMLInputElement;
		filesInDropzone = target.files;
		handleFile(filesInDropzone);
	}

	function handleOnDrop(event: DragEvent) {
		console.log('handleOnDrop fired.');
		event.preventDefault();
		filesInDropzone = event.dataTransfer?.files ?? null;
		handleFile(filesInDropzone);
	}

	function showFiles(files: FileList | null): string {
		console.log('showFiles fired.');
		if (!files || files.length === 0) return 'No files selected.';
		if (files.length > 1) return 'Only one file may be processed at a time';
		return Array.from(files)
			.map((file) => file.name)
			.join(', ');
	}

	// function handleFileChange(event: Event) {
	// const file = event.target.files[0];
	function handleFile(files: FileList) {
		const file = files[0];
		console.log('in handleFile ', file);
		if (file) {
			Papa.parse(file, {
				header: true, // If your CSV has a header row
				complete: function (results) {
					csvData = results.data;
					console.log('Parsed CSV data:', csvData, typeof results.data);
				}
			});
		}
	}
</script>

<div class="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between p-6">
	<!-- <div class="flex items-center "> -->
	<GradientButton
		color="blue"
		class="relative hover:cursor-pointer"
		size="lg"
		onclick={() => (showModal = true)}
	>
		<Indicator size="lg" color={repositoryIndicatorColor} placement="top-right" class="me-2 p-2" />
		<DatabaseOutline class="me-2 h-5 w-5" />
		Set Repository Id
	</GradientButton>
	<Tooltip transition={blur} transitionParams={{ delay: 2000 }}
		>Current Repository Id: {repository_id}.</Tooltip
	>
	<!-- <button type="button" onclick={() => (isAuthorized = !isAuthorized)}>Test Authorization Indicator</button> -->
	<GradientButton color="blue" class="relative hover:cursor-pointer" size="lg" onclick={getAPIKey}>
		<Indicator size="lg" color={indicatorColor} placement="top-right" class="me-2 p-2" />
		<ApiKeyOutline class="me-2 h-5 w-5" />
		Get API Key
	</GradientButton>
	<Tooltip transition={blur} transitionParams={{ delay: 2000 }}
		>Invokes the interos command-line interface and returns an API key.<br /> The shell command will
		open another web browser window with a<br /> good-to-go message. You can close the window.</Tooltip
	>

	<GradientButton color="blue" class="relative hover:cursor-pointer" size="lg" onclick={getAPIKey}>
		<Indicator size="lg" color={indicatorColor} placement="top-right" class="me-2 p-2" />
		<BadgeCheckOutline class="me-2 h-5 w-5" />
		Check API
	</GradientButton>
	<Tooltip transition={blur} transitionParams={{ delay: 2000 }}
		>Gets Custom fields to test if your API key is valid. If your<br />key isn't valid then get
		another one. Don't cost nuthin'.</Tooltip
	>

	<Badge color={indicatorColor} large class="text-bold w-64 rounded-lg p-4 text-black">
		Status: Authorized&nbsp;
		<Indicator size="lg" color={indicatorColor} class="me-2 p-2" />
		{isAuthorized ? 'Yes' : 'No'}
	</Badge>
	<Tooltip transition={blur} transitionParams={{ delay: 2000 }}
		>While this looks like a button, it is just a status<br />indicator to let you know if your API
		key is valid.</Tooltip
	>

	<GradientButton color="blue" class="hover:cursor-pointer" size="lg" onclick={getAPIKey}>
		<UploadOutline class="me-2 h-5 w-5" />Update Custom Fields
	</GradientButton>
	<Tooltip transition={blur} transitionParams={{ delay: 2000 }}>
		Invokes the Update custom fields API and returns 200 on success</Tooltip
	>
</div>

<!-- https://flowbite.com/docs/forms/file-input/#dropzone -->
<!-- <div class="flex items-center justify-center w-full p-8">
    <label for="dropzone-file" class="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
        <div class="flex flex-col items-center justify-center pt-5 pb-6">
            <svg class="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
            </svg>
            <p class="mb-2 text-sm text-gray-500 dark:text-gray-400"><span class="font-semibold">Click to upload</span> or drag and drop</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">CSV ONLY (MAX. 1.1415 gigabytes)</p>
        </div>
        <input id="dropzone-file" type="file" accept=".csv" class="hidden" />
    </label>
</div>  -->
<div class="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between p-4">
	<!-- https://github.com/themesberg/flowbite-svelte/blob/main/src/lib/forms/dropzone/Dropzone.svelte -->
	<Dropzone
		class="bg-gray-400"
		bind:files={filesInDropzone}
		onChange={handleOnChange}
		onDrop={handleOnDrop}
		multiple
		accept=".csv"
	>
		<!-- <svg aria-hidden="true" class="mb-3 h-10 w-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
  </svg> -->
		<svg
			class="mb-4 h-8 w-8 text-gray-500 dark:text-gray-400"
			aria-hidden="true"
			xmlns="http://www.w3.org/2000/svg"
			fill="none"
			viewBox="0 0 20 16"
		>
			<path
				stroke="currentColor"
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
			/>
		</svg>
		{#if !filesInDropzone || filesInDropzone.length === 0}
			<p class="mb-2 text-sm text-gray-500 dark:text-gray-400">
				<span class="font-semibold">Click to upload</span>
				or drag and drop
			</p>
			<p class="text-xs text-gray-500 dark:text-gray-400">
				CSV WITH HEADER ONLY (MAX. 1.14159 gigabytes)
			</p>
		{:else}
			<p class="text-sm text-green-600">{showFiles(filesInDropzone)}</p>
			<button
				class="mt-2 text-sm text-red-500 hover:underline"
				onclick={() => (filesInDropzone = null)}>Clear Files</button
			>
		{/if}
	</Dropzone>
</div>
<!-- google: papa parse with sveltekit for the following code -->
{#if csvData.length > 0}
	<div class="flex justify-around gap-2 text-green-400">
		<div class="transition:slide={{ duration: 2000 }} flex items-center justify-center p-4">
			<table class="text-green-400">
				<thead>
					<tr>
						{#each Object.keys(csvData[0]) as key}
							<th class="p-1">{key}</th>
						{/each}
					</tr>
				</thead>
				<tbody>
					{#each csvData as row}
						<tr>
							{#each Object.values(row) as value}
								<td class="p-1">{value}</td>
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<div class="rounded-lg border p-6">
			<pre>{JSON.stringify(csvData, null, 2)}</pre>
		</div>
	</div>
{/if}
<RepositoryIdModal {isRepositoryIdSet} {showModal} {repository_id} />
