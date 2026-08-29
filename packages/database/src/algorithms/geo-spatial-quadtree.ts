// Quadtree 2D Spatial Index for High-Performance Proximity Searches
export interface SpatialPoint<T = any> {
  x: number;
  y: number;
  data: T;
}

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export class QuadTree<T = any> {
  private boundary: BoundingBox;
  private capacity: number;
  private points: SpatialPoint<T>[] = [];
  private divided: boolean = false;
  private northeast: QuadTree<T> | null = null;
  private northwest: QuadTree<T> | null = null;
  private southeast: QuadTree<T> | null = null;
  private southwest: QuadTree<T> | null = null;

  constructor(boundary: BoundingBox, capacity: number = 4) {
    this.boundary = boundary;
    this.capacity = capacity;
  }

  public insert(point: SpatialPoint<T>): boolean {
    if (!this.containsPoint(this.boundary, point)) return false;

    if (this.points.length < this.capacity) {
      this.points.push(point);
      return true;
    }

    if (!this.divided) this.subdivide();

    return (
      this.northeast!.insert(point) ||
      this.northwest!.insert(point) ||
      this.southeast!.insert(point) ||
      this.southwest!.insert(point)
    );
  }

  public queryRange(range: BoundingBox, found: SpatialPoint<T>[] = []): SpatialPoint<T>[] {
    if (!this.intersects(this.boundary, range)) return found;

    for (const p of this.points) {
      if (this.containsPoint(range, p)) {
        found.push(p);
      }
    }

    if (this.divided) {
      this.northwest!.queryRange(range, found);
      this.northeast!.queryRange(range, found);
      this.southwest!.queryRange(range, found);
      this.southeast!.queryRange(range, found);
    }

    return found;
  }

  private subdivide(): void {
    const x = this.boundary.x, y = this.boundary.y, w = this.boundary.width / 2, h = this.boundary.height / 2;
    this.northeast = new QuadTree<T>({ x: x + w, y, width: w, height: h }, this.capacity);
    this.northwest = new QuadTree<T>({ x, y, width: w, height: h }, this.capacity);
    this.southeast = new QuadTree<T>({ x: x + w, y: y + h, width: w, height: h }, this.capacity);
    this.southwest = new QuadTree<T>({ x, y: y + h, width: w, height: h }, this.capacity);
    this.divided = true;
  }

  private containsPoint(box: BoundingBox, point: SpatialPoint<T>): boolean {
    return (
      point.x >= box.x &&
      point.x <= box.x + box.width &&
      point.y >= box.y &&
      point.y <= box.y + box.height
    );
  }

  private intersects(a: BoundingBox, b: BoundingBox): boolean {
    return !(
      b.x > a.x + a.width ||
      b.x + b.width < a.x ||
      b.y > a.y + a.height ||
      b.y + b.height < a.y
    );
  }
}
