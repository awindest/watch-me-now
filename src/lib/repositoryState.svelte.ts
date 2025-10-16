import { getContext, setContext } from 'svelte'
import { RepositoryType } from './types.ts'

export class RepositoryState {
    repositoryState = $state<RepositoryType>()

    constructor() {
        console.log('Created RepositoryState', this.repositoryState)
    }
    setRepositoryState(repository_id: string, showModalState: boolean) {
        this.repositoryState.repository_id = repository_id
        this.repositoryState.showModal = showModalState
    }
    clearRepositoryState() {
        this.repositoryState.repository_id = 'None'
        this.repositoryState.showModalState = false
    }
}