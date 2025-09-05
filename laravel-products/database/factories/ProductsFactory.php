<?php

namespace Database\Factories;

use App\Models\Products;
use Faker\Generator as Faker;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Products>
 */
class ProductsFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => $this->faker->word(),
            'description' => $this->faker->sentence(),
            'price' => $this->faker->randomFloat(2, 1, 100),  // Cena no 1 līdz 100 ar divām zīmēm aiz komata
            'status' => $this->faker->randomElement(['available', 'out_of_stock', 'discontinued']),
        ];
    }
}
