import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { DetailWidgetProps, AdminProduct } from "@medusajs/framework/types"

const CustomProductWidget = ({ data }: DetailWidgetProps<AdminProduct>) => {
    return (
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadpw-sm mt-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Hello</h2>
            <p className="text-gray-600">
                Product name: <strong className="text-blue-600">{data.title}</strong>
            </p>
            <p className="text-sm text-gray-400 mt-2">
                Product ID : {data.id} <br />
                Product Title : {data.title} <br />
                Product Description : {data.description} <br />
                Product Price : {data.variants?.[0]?.prices?.[0]?.amount} <br />
                Product Stock : {data.variants?.[0]?.manage_inventory ? "Yes" : "No"} <br />
                Product Image : {data.images?.[0]?.url} <br />
                Product Thumbnail : {data.thumbnail} <br />
            </p>
        </div>
    )
}

export const config = defineWidgetConfig({
    zone: "product.details.after",
})

export default CustomProductWidget
