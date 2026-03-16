"use client";

import dynamic from "next/dynamic";

// Dynamically import the actual map component with SSR disabled
const PropertiesMapClient = dynamic(() => import("./PropertiesMapInner"), { ssr: false });

type MapProps = {
    properties: any[];
};

export default function PropertiesMap({ properties }: MapProps) {
    return <PropertiesMapClient properties={properties} />;
}
