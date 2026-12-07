/**
 * Something read from each item: the key of one of its fields, or a function of the item. Its
 * value is a string, such as a colour's name or a status
 */
export type FrTimelineReader<Item> = (keyof Item & string) | ((item: Item) => string | undefined);

/** What the `item` slot is given */
export interface FrTimelineItemScope<Item> {
  /** The item */
  item: Item;
  /** Its place in `items`, from 0 */
  index: number;
}
