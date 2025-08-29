<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Electronics',
                'description' => 'Latest electronic gadgets and devices',
                'slug' => 'electronics',
                'icon' => '📱',
                'is_active' => true,
            ],
            [
                'name' => 'Fashion',
                'description' => 'Trendy clothing and accessories',
                'slug' => 'fashion',
                'icon' => '👗',
                'is_active' => true,
            ],
            [
                'name' => 'Home & Garden',
                'description' => 'Everything for your home and garden',
                'slug' => 'home-garden',
                'icon' => '🏠',
                'is_active' => true,
            ],
            [
                'name' => 'Sports & Outdoors',
                'description' => 'Sports equipment and outdoor gear',
                'slug' => 'sports-outdoors',
                'icon' => '⚽',
                'is_active' => true,
            ],
            [
                'name' => 'Books & Media',
                'description' => 'Books, movies, and digital content',
                'slug' => 'books-media',
                'icon' => '📚',
                'is_active' => true,
            ],
            [
                'name' => 'Health & Beauty',
                'description' => 'Health products and beauty essentials',
                'slug' => 'health-beauty',
                'icon' => '💄',
                'is_active' => true,
            ],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }

        $this->command->info('Categories seeded successfully!');
    }
}
