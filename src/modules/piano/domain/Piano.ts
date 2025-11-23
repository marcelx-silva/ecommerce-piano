export interface PianoProps {
  id?: string;
  name: string;
  brand: string;
  price: number;
}

export class PianoEntity {
  private constructor(private props: PianoProps) {}

  static of(props: PianoProps): PianoEntity {
    return new PianoEntity(props);
  }

  get id(): string | undefined {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get brand(): string {
    return this.props.brand;
  }

  get price(): number {
    return this.props.price;
  }
}
