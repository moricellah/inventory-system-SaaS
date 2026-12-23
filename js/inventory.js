
window.shelfControlData = {
    categories: [],
    brands: [],
    items: [],
    packages: [],
    stock: []
};

async function loadInventoryData() {
    console.log("Loading Shelf Control database...");

    try {
        const [
            categoriesResult,
            brandsResult,
            itemsResult,
            packagesResult,
            stockResult
        ] = await Promise.all([
            supabaseClient
                .from("categories")
                .select("*")
                .eq("is_active", true)
                .order("category_name"),

            supabaseClient
                .from("brands")
                .select("*")
                .eq("is_active", true)
                .order("brand_name"),

            supabaseClient
                .from("inventory_items")
                .select("*")
                .eq("is_active", true)
                .order("item_name"),

            supabaseClient
                .from("item_packages")
                .select("*")
                .eq("is_active", true)
                .order("package_name"),

            supabaseClient
                .from("inventory_current_stock")
                .select("*")
                .order("item_name")
        ]);

        const results = [
            categoriesResult,
            brandsResult,
            itemsResult,
            packagesResult,
            stockResult
        ];

        const failed = results.find(result => result.error);

        if (failed) {
            throw failed.error;
        }

        window.shelfControlData = {
            categories: categoriesResult.data || [],
            brands: brandsResult.data || [],
            items: itemsResult.data || [],
            packages: packagesResult.data || [],
            stock: stockResult.data || []
        };

        console.log("Shelf Control database connected!");
        console.log("Categories:", categoriesResult.data.length);
        console.log("Brands:", brandsResult.data.length);
        console.log("Inventory items:", itemsResult.data.length);
        console.log("Package options:", packagesResult.data.length);
        console.log("Stock records:", stockResult.data.length);

        return window.shelfControlData;

    } catch (error) {
        console.error("Inventory database error:", error);
        throw error;
    }
}
