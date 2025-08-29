<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product;
use App\Models\Category;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            [
                'name' => 'Wireless Bluetooth Headphones',
                'description' => 'High-quality wireless headphones with noise cancellation',
                'price' => 99.99,
                'original_price' => 129.99,
                'category_id' => 1, // Electronics
                'slug' => 'wireless-bluetooth-headphones',
                'image' => '🎧',
                'stock' => 50,
                'is_featured' => true,
                'is_active' => true,
            ],
            [
                'name' => 'Smart Fitness Watch',
                'description' => 'Track your fitness goals with this advanced smartwatch',
                'price' => 199.99,
                'original_price' => 249.99,
                'category_id' => 1, // Electronics
                'slug' => 'smart-fitness-watch',
                'image' => '⌚',
                'stock' => 30,
                'is_featured' => true,
                'is_active' => true,
            ],
            [
                'name' => 'Designer T-Shirt',
                'description' => 'Comfortable and stylish designer t-shirt',
                'price' => 29.99,
                'original_price' => 39.99,
                'category_id' => 2, // Fashion
                'slug' => 'designer-t-shirt',
                'image' => '👕',
                'stock' => 100,
                'is_featured' => false,
                'is_active' => true,
            ],
            [
                'name' => 'Garden Tool Set',
                'description' => 'Complete set of essential garden tools',
                'price' => 79.99,
                'original_price' => 99.99,
                'category_id' => 3, // Home & Garden
                'slug' => 'garden-tool-set',
                'image' => '🌱',
                'stock' => 25,
                'is_featured' => false,
                'is_active' => true,
            ],
            [
                'name' => 'Yoga Mat Premium',
                'description' => 'High-quality yoga mat for your fitness routine',
                'price' => 49.99,
                'original_price' => 69.99,
                'category_id' => 4, // Sports & Outdoors
                'slug' => 'yoga-mat-premium',
                'image' => '🧘',
                'stock' => 75,
                'is_featured' => true,
                'is_active' => true,
            ],
            [
                'name' => 'Bestseller Novel',
                'description' => 'Award-winning novel that everyone is talking about',
                'price' => 19.99,
                'original_price' => 24.99,
                'category_id' => 5, // Books & Media
                'slug' => 'bestseller-novel',
                'image' => '📖',
                'stock' => 200,
                'is_featured' => false,
                'is_active' => true,
            ],
            [
                'name' => 'Organic Face Cream',
                'description' => 'Natural and organic face cream for all skin types',
                'price' => 34.99,
                'original_price' => 44.99,
                'category_id' => 6, // Health & Beauty
                'slug' => 'organic-face-cream',
                'image' => '🧴',
                'stock' => 60,
                'is_featured' => false,
                'is_active' => true,
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }

        $this->command->info('Products seeded successfully!');
    }
}
