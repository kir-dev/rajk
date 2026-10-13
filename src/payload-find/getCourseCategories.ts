'use server';

import { getPayload } from 'payload';
import config from "@payload-config";

// A kurzustérkép szűrőinek sorrendje; az itt nem szereplő kategóriák a végére kerülnek
const categoryOrder = [
    "Közgazdaságtan",
    "Üzlet és menedzsment",
    "Társadalom- és politikatudomány",
    "Adattudomány és kvantitatív módszerek",
    "Szociológia és antropológia",
    "Művészet, társadalom és kitekintés",
];

export default async function getCourseCategories(){
    const payload = await getPayload({ config });
    const courseCategories = await payload.find({
        collection: 'course-categories',
        limit: 100,
    });

    const rank = (name: string) => {
        const index = categoryOrder.indexOf(name);
        return index === -1 ? categoryOrder.length : index;
    };
    return courseCategories.docs.sort((a, b) => rank(a.name) - rank(b.name));
}
