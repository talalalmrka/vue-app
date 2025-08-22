export interface ItemType {
    id: number | string;
    name: string;
    children?: ItemType[]
}