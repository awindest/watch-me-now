<script>
    import { Button, Modal, Label, Input } from "flowbite-svelte"
    
    let error = $state("")

    let { showModal, isRepositoryIdSet, repository_id } = $props()

function onaction({ action, data }) {
      error = "";
      // Check the data validity, return false to prevent dialog closing; anything else to proceed
      if (action == "ok" && data.get("repository_id").length < 12) {
        error = "Are you sure this is the correct repository id?";
        return false;
      }
      if (action == "cancel") {
        repository_id = "None"
        isRepositoryIdSet = false
      }
      if(action == "ok") {
        repository_id = data.get("repository_id")
        isRepositoryIdSet = true
      }
      console.log('repository_id ', repository_id, showModal)
      showModal = false
  }

</script>

<Modal form bind:open={showModal} size="xs" {onaction}>
  <div class="flex flex-col space-y-6">
    <h3 class="mb-4 text-xl font-medium text-gray-900 dark:text-white">Set Repository Id</h3>
    {#if error}
      <Label color="red">{error}</Label>
    {/if}
    <Label class="space-y-2">
      <h3>Current Repository ID: {repository_id}</h3>
    </Label>
    <Label class="space-y-2">
      <span>New Repository Id</span>
      <Input type="input" name="repository_id" placeholder="Repository Id" />
    </Label>
    <div class="text-sm font-medium text-gray-500 dark:text-gray-300">
      Note: For security reasons, once you close your this web session window, your data goes away.
    </div>
    <div class="flex justify-around">
      <Button color="blue" type="submit" value="cancel">Cancel</Button>
      <Button color="blue" type="submit" value="ok">OK</Button>
    </div>

  </div>
</Modal>