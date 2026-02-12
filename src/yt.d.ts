declare namespace YT {
  class Player {
    constructor(elementId: string, options: any)
    playVideo(): void
    pauseVideo(): void
    destroy(): void
    getPlayerState(): number
  }
}
