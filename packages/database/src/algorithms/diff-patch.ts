// JSON Object Diff & Patch Generator for SIEM Audit Diffs
export interface JsonDiffEntry {
  path: string;
  op: 'ADD' | 'REMOVE' | 'REPLACE';
  oldValue?: any;
  newValue?: any;
}

export class JsonDiffEngine {
  public static calculateDiff(beforeObj: Record<string, any>, afterObj: Record<string, any>, currentPath: string = ''): JsonDiffEntry[] {
    const diffs: JsonDiffEntry[] = [];
    const allKeys = Array.from(new Set([...Object.keys(beforeObj || {}), ...Object.keys(afterObj || {})]));

    for (const key of allKeys) {
      const fieldPath = currentPath ? `${currentPath}.${key}` : key;
      const valBefore = beforeObj ? beforeObj[key] : undefined;
      const valAfter = afterObj ? afterObj[key] : undefined;

      if (valBefore === undefined && valAfter !== undefined) {
        diffs.push({ path: fieldPath, op: 'ADD', newValue: valAfter });
      } else if (valBefore !== undefined && valAfter === undefined) {
        diffs.push({ path: fieldPath, op: 'REMOVE', oldValue: valBefore });
      } else if (typeof valBefore === 'object' && typeof valAfter === 'object' && valBefore !== null && valAfter !== null) {
        diffs.push(...this.calculateDiff(valBefore, valAfter, fieldPath));
      } else if (valBefore !== valAfter) {
        diffs.push({ path: fieldPath, op: 'REPLACE', oldValue: valBefore, newValue: valAfter });
      }
    }

    return diffs;
  }
}
