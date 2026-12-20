package com.ecommerce.store.exception;

/** Aranan kayıt (ürün, sipariş vb.) bulunamadığında fırlatılır. */
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
