import mitt from "mitt";
import type { Item } from '@/types';
type Events = {
    edit: Item;
    remove: Item;
    add: void;
    reset: void;
};

const EventBus = mitt<Events>();

export default EventBus;