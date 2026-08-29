export class IpAccessControlService {
  private allowList: Set<string> = new Set();
  private blockList: Set<string> = new Set();

  public allowIp(ip: string): void {
    this.blockList.delete(ip);
    this.allowList.add(ip);
  }

  public blockIp(ip: string): void {
    this.allowList.delete(ip);
    this.blockList.add(ip);
  }

  public isIpAllowed(ip: string): boolean {
    if (this.blockList.has(ip)) return false;
    if (this.allowList.size > 0 && !this.allowList.has(ip)) return false;
    return true;
  }
}
