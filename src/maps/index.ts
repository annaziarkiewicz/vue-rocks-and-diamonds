import { granite } from '@/maps/granite'
import { limestone } from '@/maps/limestone'
import { quartzite } from '@/maps//quartzite'
import { marble } from '@/maps/marble'
import { basalt} from '@/maps/basalt'
import { sandstone } from '@/maps/sandstone'
import { gabbro } from '@/maps/gabbro'
import { rhyolite } from '@/maps/rhyolite'
import { andesite } from '@/maps/andesite'
import { conglomerate } from '@/maps/conglomerate'

export type MapName =
    | 'granite'
    | 'limestone'
    | 'quartzite'
    | 'marble'
    | 'basalt'
    | 'sandstone'
    | 'gabbro'
    | 'rhyolite'
    | 'andesite'
    | 'conglomerate'

export interface NamedMap {
    name: MapName
    data: string[]
}

export const MAPS: Record<MapName, string[]> = {
    granite,
    limestone,
    quartzite,
    marble,
    basalt,
    sandstone,
    gabbro,
    rhyolite,
    andesite,
    conglomerate
}

export const MAP_LIST: NamedMap[] = [
    { name: 'granite', data: granite },
    { name: 'limestone', data: limestone },
    { name: 'quartzite', data: quartzite },
    { name: 'marble', data: marble },
    { name: 'basalt', data: basalt },
    { name: 'sandstone', data: sandstone },
    { name: 'gabbro', data: gabbro },
    { name: 'rhyolite', data: rhyolite },
    { name: 'andesite', data: andesite },
    { name: 'conglomerate', data: conglomerate },
]