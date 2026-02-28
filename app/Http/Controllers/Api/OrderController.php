<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Support\Facades\DB;
use App\Models\Product;


class OrderController extends Controller
{

    public function index()
    {
        return Order::all();
    }
    public function store(Request $request)
    {
        return DB::transaction(function () use ($request) {

            $total = 0;

            $order = Order::create([
                'customer_name' => $request->customer_name,
                'total_amount' => 0
            ]);

            foreach ($request->items as $item) {

                $product = Product::lockForUpdate()->find($item['product_id']);

                if ($product->stock_quantity < $item['quantity']) {
                    abort(400, 'Stock insufficient');
                }

                $subtotal = $product->price * $item['quantity'];
                $total += $subtotal;

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'quantity' => $item['quantity'],
                    'unit_price' => $product->price,
                    'subtotal' => $subtotal
                ]);

                $product->decrement('stock_quantity', $item['quantity']);
            }

            $order->update(['total_amount' => $total]);

            return $order->load('items.product');
        });
    }
}
