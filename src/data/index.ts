import { module1 } from './module1';
import { module2 } from './module2';
import { module3 } from './module3';
import { module4 } from './module4';
import { module5 } from './module5';
import { ModuleMeta } from '../types';

export const ALL_MODULES: ModuleMeta[] = [module1, module2, module3, module4, module5];

export const ALL_TOPICS = ALL_MODULES.flatMap((m) => m.topics);
