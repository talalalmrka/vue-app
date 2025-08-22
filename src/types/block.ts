export interface BlockFeatures {
    typography: boolean;
    bgColor: boolean;
    bgImage: boolean;
    margin: boolean;
    padding: boolean;
    border: boolean;
    shadow: boolean;
    htmlAnchor: boolean;
    className: boolean;
    style: boolean;
}

export interface BlockType {
    id: string;
    type: string;
    icon?: string;
    label?: string;
    children?: BlockType[];
    inner?: string | string[];
    features: string[];
    attributes: Record<string, any>;
    [key: string]: any;
}