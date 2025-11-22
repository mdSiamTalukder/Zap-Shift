import React from 'react';
import MapView from './MapView';
import { useLoaderData } from 'react-router';

const Coverage = () => {

    const serviceCenter = useLoaderData()

    return (
        <div className="max-w-5xl mx-auto px-4 py-10">

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-center">
                We are available in 64 districts
            </h1>

            {/* Search box (details coming later) */}
            {/* <div className="mt-6 flex justify-center">
                <input
                    type="text"
                    placeholder="Search district..."
                    className="input input-bordered w-full max-w-md"
                />
            </div> */}

            {/* Map */}
            {/* <MapView /> */}
            <MapView serviceCenter={serviceCenter}></MapView>
        </div>
    );
};

export default Coverage;