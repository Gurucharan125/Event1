import { Suspense } from "react";

export default function RegisterLayout(props) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <div>
                {props.children}
            </div>
        </Suspense>
    );
}